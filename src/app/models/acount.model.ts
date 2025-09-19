export interface IFund {
  id: number;
  nombre: string;
  montoMinimo: number;
  categoria: 'FPV' | 'FIC';
}
