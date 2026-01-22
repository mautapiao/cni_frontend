export interface Recorrido {
  id: number;
  fecha: string;        
  ruta: string;
  interseccion: string;
  estado: string;
  latitud: number;
  longitud: number;
  buses_id: number;     
  lineas_id: number;    
}