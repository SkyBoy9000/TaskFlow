export type KategorijaId = 'sola' | 'trening' | 'osebno' | 'drugo';

export type Kategorija = {
  id: KategorijaId;
  ime: string;
};

export const kategorije: Kategorija[] = [
  { id: 'sola', ime: 'Šola' },
  { id: 'trening', ime: 'Trening' },
  { id: 'osebno', ime: 'Osebno' },
  { id: 'drugo', ime: 'Drugo' },
];

export function imeKategorije(id: KategorijaId): string {
  return kategorije.find((kategorija) => kategorija.id === id)?.ime ?? 'Drugo';
}
