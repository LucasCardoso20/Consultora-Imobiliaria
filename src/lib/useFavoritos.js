import { useSyncExternalStore } from 'react';

const CHAVE = 'marilda:favoritos';
const ouvintes = new Set();

const ler = () => {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

let atual = ler();

const alternar = (id) => {
  atual = atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id];
  try {
    localStorage.setItem(CHAVE, JSON.stringify(atual));
  } catch {
    // Sem armazenamento, os favoritos valem só nesta visita.
  }
  ouvintes.forEach((f) => f());
};

const assinar = (f) => {
  ouvintes.add(f);
  return () => ouvintes.delete(f);
};

export function useFavoritos() {
  return { favoritos: useSyncExternalStore(assinar, () => atual), alternar };
}
