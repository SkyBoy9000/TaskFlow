import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { testneNaloge } from '@/data/testni-podatki';
import { Naloga, ustvariId, VnosNaloge } from '@/utils/pomozne-funkcije';
import { naloziNaloge, shraniNaloge } from '@/utils/shramba';

export type VrstaObvestila = 'uspeh' | 'napaka';

export type Obvestilo = {
  id: number;
  vrsta: VrstaObvestila;
  besedilo: string;
};

type NalogeKontekstVrednost = {
  naloge: Naloga[];
  nalozeno: boolean;
  obvestilo: Obvestilo | null;
  pokaziObvestilo: (vrsta: VrstaObvestila, besedilo: string) => void;
  dodajNalogo: (vnos: VnosNaloge) => Promise<void>;
  posodobiNalogo: (id: string, vnos: VnosNaloge) => Promise<void>;
  prepniNalogo: (id: string) => Promise<void>;
  odstraniNalogo: (id: string) => Promise<void>;
  naloziTestnePodatke: () => Promise<void>;
};

const NalogeKontekst = createContext<NalogeKontekstVrednost | null>(null);

const TRAJANJE_OBVESTILA_MS = 3000;

export function NalogeProvider({ children }: { children: ReactNode }) {
  const [naloge, setNaloge] = useState<Naloga[]>([]);
  const [nalozeno, setNalozeno] = useState(false);
  const [obvestilo, setObvestilo] = useState<Obvestilo | null>(null);

  // Zadnje stanje seznama, da zaporedni klici ne delajo s starimi podatki.
  const nalogeRef = useRef<Naloga[]>([]);
  const casovnikObvestila = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pokaziObvestilo = useCallback((vrsta: VrstaObvestila, besedilo: string) => {
    if (casovnikObvestila.current) clearTimeout(casovnikObvestila.current);
    setObvestilo({ id: Date.now(), vrsta, besedilo });
    casovnikObvestila.current = setTimeout(() => setObvestilo(null), TRAJANJE_OBVESTILA_MS);
  }, []);

  /** Nastavi nov seznam, ga shrani in uporabniku sporoči rezultat. */
  const uveljavi = useCallback(
    async (novSeznam: Naloga[], sporocilo: string) => {
      nalogeRef.current = novSeznam;
      setNaloge(novSeznam);
      try {
        await shraniNaloge(novSeznam);
        pokaziObvestilo('uspeh', sporocilo);
      } catch {
        pokaziObvestilo('napaka', 'Shranjevanje ni uspelo. Poskusi znova.');
      }
    },
    [pokaziObvestilo],
  );

  // Ob zagonu naloži shranjene podatke (ali testne, če jih še ni).
  useEffect(() => {
    let preklicano = false;

    async function zacni() {
      try {
        const shranjene = await naloziNaloge();
        if (preklicano) return;
        const zacetne = shranjene ?? testneNaloge;
        nalogeRef.current = zacetne;
        setNaloge(zacetne);
        if (shranjene === null) await shraniNaloge(zacetne);
      } catch {
        if (!preklicano) pokaziObvestilo('napaka', 'Podatkov ni bilo mogoče naložiti.');
      } finally {
        if (!preklicano) setNalozeno(true);
      }
    }

    zacni();
    return () => {
      preklicano = true;
      if (casovnikObvestila.current) clearTimeout(casovnikObvestila.current);
    };
  }, [pokaziObvestilo]);

  const dodajNalogo = useCallback(
    (vnos: VnosNaloge) =>
      uveljavi(
        [...nalogeRef.current, { ...vnos, id: ustvariId(), opravljeno: false }],
        'Naloga je shranjena.',
      ),
    [uveljavi],
  );

  const posodobiNalogo = useCallback(
    (id: string, vnos: VnosNaloge) =>
      uveljavi(
        nalogeRef.current.map((naloga) => (naloga.id === id ? { ...naloga, ...vnos } : naloga)),
        'Spremembe so shranjene.',
      ),
    [uveljavi],
  );

  const prepniNalogo = useCallback(
    (id: string) => {
      const naloga = nalogeRef.current.find((n) => n.id === id);
      const sporocilo = naloga?.opravljeno ? 'Naloga ni več opravljena.' : 'Naloga je opravljena.';
      return uveljavi(
        nalogeRef.current.map((n) => (n.id === id ? { ...n, opravljeno: !n.opravljeno } : n)),
        sporocilo,
      );
    },
    [uveljavi],
  );

  const odstraniNalogo = useCallback(
    (id: string) =>
      uveljavi(
        nalogeRef.current.filter((naloga) => naloga.id !== id),
        'Naloga je odstranjena.',
      ),
    [uveljavi],
  );

  const naloziTestnePodatke = useCallback(
    () => uveljavi(testneNaloge, 'Testni podatki so naloženi.'),
    [uveljavi],
  );

  const vrednost = useMemo(
    () => ({
      naloge,
      nalozeno,
      obvestilo,
      pokaziObvestilo,
      dodajNalogo,
      posodobiNalogo,
      prepniNalogo,
      odstraniNalogo,
      naloziTestnePodatke,
    }),
    [
      naloge,
      nalozeno,
      obvestilo,
      pokaziObvestilo,
      dodajNalogo,
      posodobiNalogo,
      prepniNalogo,
      odstraniNalogo,
      naloziTestnePodatke,
    ],
  );

  return <NalogeKontekst.Provider value={vrednost}>{children}</NalogeKontekst.Provider>;
}

export function useNaloge(): NalogeKontekstVrednost {
  const kontekst = useContext(NalogeKontekst);
  if (kontekst === null) {
    throw new Error('useNaloge je treba uporabiti znotraj NalogeProvider.');
  }
  return kontekst;
}
