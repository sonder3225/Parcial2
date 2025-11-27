export interface Heroe{
   nombre: string;
   bio: string;
   img: string;
   aparicion: string;
   casa: string;
   idx?: number;
  alias?: string | string[];
   poderes?: string[];
   habilidades?: string[];
   debilidades?: string[];
   altura?: string;
   ocupacion?: string;
  teams?: string[];
   metricas?: {
     fuerza?: number;
     velocidad?: number;
     inteligencia?: number;
   };
}
