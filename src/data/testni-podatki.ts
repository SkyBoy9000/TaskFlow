// Testni podatki. Uporabijo se ob prvem zagonu aplikacije in ob ročni
// ponastavitvi (zavihek »O aplikaciji«). Ko bo na voljo strežnik, jih nadomesti API.

import { Naloga } from '@/utils/pomozne-funkcije';

export const testneNaloge: Naloga[] = [
  {
    id: 'test-1',
    ime: 'Predavanja',
    opis: 'RPS in matematika, učilnica 12.',
    cas: '08:00',
    kategorija: 'sola',
    opravljeno: true,
  },
  {
    id: 'test-2',
    ime: 'Priprava na test',
    opis: 'Ponovi poglavja 3 in 4.',
    cas: '15:30',
    kategorija: 'sola',
    opravljeno: false,
  },
  {
    id: 'test-3',
    ime: 'Trening',
    opis: '',
    cas: '17:30',
    kategorija: 'trening',
    opravljeno: false,
  },
  {
    id: 'test-4',
    ime: 'Nakup za večerjo',
    opis: 'Zelenjava in kruh.',
    cas: '19:00',
    kategorija: 'osebno',
    opravljeno: false,
  },
];
