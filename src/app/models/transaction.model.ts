export interface ITransaction {
  id: number;
  fondoId: number;
  tipo: 'SUSCRIPCION' | 'CANCELACION';
  monto: number;
  fecha: Date;
}
