import { Injectable } from '@angular/core';
import { Heroe } from '../models/heroes.interface';
@Injectable({
  providedIn: 'root'
})
export class HeroesService {

    private heroes: Heroe[] = [
    {
      nombre: "Aquaman",
      alias: ['Arthur Curry', 'Rey de Atlantis', 'El Rey del Mar', 'Señor de los Océanos', 'Atlante'],
      bio: "El poder más reconocido de Aquaman es la capacidad telepática para comunicarse con la vida marina y convocarla a grandes distancias.",
      img: "img/aquaman.png",
      aparicion: "1941-11-01",
      casa: "DC",
      poderes: ["Comunicación telepática con la fauna marina", "Superfuerza", "Respiración subacuática"],
      habilidades: ["Navegación oceánica", "Liderazgo como Rey de Atlantis"],
      debilidades: ["Deshidratación prolongada fuera del agua", "Manipulaciones mágicas específicas"],
      altura: "1.90 m",
      ocupacion: "Rey de Atlantis / Guardián del océano",
      metricas: { fuerza: 80, velocidad: 60, inteligencia: 65 }
    },
    {
      nombre: "Batman",
      alias: ['Bruce Wayne', 'El Caballero de la Noche', 'El Murciélago', 'Caballero Encapotado', 'Dark Knight'],
      bio: "Detective maestro, artista marcial y millonario que combate el crimen mediante preparación, tecnología y disciplina.",
      img: "img/batman.png",
      aparicion: "1939-05-01",
      casa: "DC",
      poderes: [],
      habilidades: ["Maestro en artes marciales", "Detective forense", "Estratega y táctico"],
      debilidades: ["Limitaciones humanas (fatiga, heridas)", "Dependencia de equipo y recursos"],
      altura: "1.88 m",
      ocupacion: "Filántropo / Vigilante",
      metricas: { fuerza: 30, velocidad: 40, inteligencia: 95 }
    },
    {
      nombre: "Daredevil",
      alias: ['Matt Murdock', 'El Hombre Sin Miedo', 'Red Devil', 'Abogado Ciego', 'Vigilante Ciego'],
      bio: "A pesar de su ceguera, Daredevil desarrolló sentidos incrementados y un 'radar' que le permite percibir el entorno con gran detalle.",
      img: "img/daredevil.png",
      aparicion: "1964-01-01",
      casa: "Marvel",
      poderes: ["Sentidos sobrehumanos", "Radar sensorial"],
      habilidades: ["Boxeo y combate cuerpo a cuerpo", "Abogado defensor"],
      debilidades: ["Vulnerable a ataques sónicos extremos", "Limitaciones por heridas"],
      altura: "1.78 m",
      ocupacion: "Abogado / Vigilante",
      metricas: { fuerza: 55, velocidad: 65, inteligencia: 75 }
    },
    {
      nombre: "Hulk",
      alias: ['Bruce Banner', 'El Increíble Hulk', 'Goliat Verde', 'Gigante Esmeralda', 'El Monstruo'],
      bio: "Su principal poder es aumentar su fuerza conforme crece su furia; posee una resistencia y regeneración excepcionales.",
      img: "img/hulk.png",
      aparicion: "1962-05-01",
      casa: "Marvel",
      teams: ['Avengers'],
      poderes: ["Fuerza prácticamente ilimitada", "Regeneración acelerada", "Resistencia a daño"],
      habilidades: ["Experto en física en su identidad civil"],
      debilidades: ["Pérdida de control emocional", "Vulnerable a ataques que afecten la mente"],
      altura: "2.44 m",
      ocupacion: "Científico / Alter ego inestable",
      metricas: { fuerza: 99, velocidad: 50, inteligencia: 40 }
    },
    {
      nombre: "Linterna Verde",
      alias: ['Hal Jordan', 'Linterna Verde', 'Green Lantern', 'Guardían del Sector', 'Portador del Anillo'],
      bio: "Portador del anillo de poder que crea constructos de luz sólida basados en la voluntad del usuario.",
      img: "img/linterna-verde.png",
      aparicion: "1940-06-01",
      casa: "DC",
      poderes: ["Anillo de poder: constructos energéticos", "Vuelo", "Proyección de energía"],
      habilidades: ["Disciplina y voluntad fuerte", "Piloto experto"],
      debilidades: ["Debilidad temporal frente a color amarillo (depende de versión)", "Dependencia del anillo"],
      altura: "1.83 m",
      ocupacion: "Piloto / Guardián del sector espacial",
      metricas: { fuerza: 60, velocidad: 70, inteligencia: 70 }
    },
    {
      nombre: "Spider-Man",
      alias: ['Peter Parker', 'El Hombre Araña', 'Spidey', 'Wall-Crawler', 'Araña Amistosa'],
      bio: "Obtuvo poderes arácnidos tras la mordedura de una araña radioactiva: fuerza, agilidad y sentido arácnido.",
      img: "img/spiderman.png",
      aparicion: "1962-08-01",
      casa: "Marvel",
      teams: ['Avengers'],
      poderes: ["Fuerza aumentada", "Adherencia a superficies", "Sentido arácnido"],
      habilidades: ["Ingeniería (creador de lanzatelarañas)", "Agilidad y acrobacia"],
      debilidades: ["Responsabilidades personales que lo distraen", "Vulnerabilidad al daño físico"],
      altura: "1.78 m",
      ocupacion: "Estudiante / Fotógrafo / Héroe amistoso",
      metricas: { fuerza: 60, velocidad: 75, inteligencia: 85 }
    },
    {
      nombre: "Wolverine",
      alias: ['Logan', 'James Howlett', 'Arma X', 'Lobezno', 'El Colmillo'],
      bio: "Posee factor de curación que le permite regenerarse, y garras de adamantium retráctiles en sus manos.",
      img: "img/wolverine.png",
      aparicion: "1974-11-01",
      casa: "Marvel",
      teams: ['X-Men'],
      poderes: ["Regeneración acelerada", "Garras de adamantium", "Sentidos agudizados"],
      habilidades: ["Combate cuerpo a cuerpo experto", "Supervivencia y rastreo"],
      debilidades: ["Trauma emocional", "Algunas toxinas pueden ralentizar su curación"],
      altura: "1.60 m",
      ocupacion: "Mutante / Exsoldado",
      metricas: { fuerza: 70, velocidad: 60, inteligencia: 65 }
    }
  ];
  private villanos: Heroe[] = [
    {
      nombre: 'Doctor Doom',
      alias: ['Victor von Doom', 'Dr. Doom', 'El Doctor Muerte', 'Señor Doom', 'Monarca de Latveria'],
      bio: 'Victor von Doom es un villano genio, monarca de Latveria y enemigo recurrente de los Cuatro Fantásticos; gran dominio de la ciencia y la magia.',
      img: 'img/doom.png',
      aparicion: '1962-08-01',
      casa: 'Marvel',
      poderes: ["Magia arcana", "Armadura tecnológica avanzada"],
      habilidades: ["Genio científico", "Gobernanza y estrategia"],
      debilidades: ["Orgullo extremo", "Dependencia a sus propios planes"] ,
      altura: '1.85 m',
      ocupacion: 'Monarca de Latveria / Científico',
      metricas: { fuerza: 75, velocidad: 40, inteligencia: 98 }
    },
    {
      nombre: 'Joker',
      alias: ['El Joker', 'Príncipe Payaso del Crimen', 'Payaso Asesino', 'El Bromista', 'Clown Prince'],
      bio: 'El Joker es un criminal psicópata con una apariencia de payaso, archienemigo de Batman; impredecible y sádico.',
      img: 'img/joker.png',
      aparicion: '1940-04-25',
      casa: 'DC',
      poderes: [],
      habilidades: ["Maestro de la manipulación", "Ingenio criminal"],
      debilidades: ["Inestabilidad mental", "Obsesión por Batman"],
      altura: '1.85 m',
      ocupacion: 'Criminal / Anarquista',
      metricas: { fuerza: 25, velocidad: 45, inteligencia: 90 }
    },
    {
      nombre: 'Lex Luthor',
      alias: ['Alexander Joseph Luthor', 'Lex', 'Magnate Luthor', 'Sr. Luthor', 'El Empresario'],
      bio: 'Magnate y genio científico; uno de los antagonistas principales de Superman, usa su inteligencia y recursos para enfrentarlo.',
      img: 'img/lex-luthor.png',
      aparicion: '1940-04-01',
      casa: 'DC',
      poderes: [],
      habilidades: ["Genio empresarial", "Ingeniería y ciencia avanzada"],
      debilidades: ["Orgullo y ambición desmedida"],
      altura: '1.82 m',
      ocupacion: 'Magnate / Científico',
      metricas: { fuerza: 30, velocidad: 40, inteligencia: 99 }
    },
    {
      nombre: 'Red Skull',
      alias: ['Johann Schmidt', 'Cráneo Rojo', 'Red Skull', 'Comandante Schmidt', 'Skull'],
      bio: 'Uno de los villanos nazis más peligrosos en los cómics de Captain America; líder y estratega despiadado.',
      img: 'img/red-skul.png',
      aparicion: '1941-03-01',
      casa: 'Marvel',
      poderes: [],
      habilidades: ["Liderazgo militar", "Tácticas de guerra"],
      debilidades: ["Fanatismo ideológico", "Sobreconfianza"],
      altura: '1.80 m',
      ocupacion: 'Líder / Militar',
      metricas: { fuerza: 40, velocidad: 40, inteligencia: 75 }
    },
    {
      nombre: 'Thanos',
      alias: ['Thanos el Titán Loco', 'Thanos', 'El Titán', 'Devorador de Mundos', 'Titan Loco'],
      bio: 'Titán obsesionado con el equilibrio cósmico; cuando posee las Gemas del Infinito es prácticamente imparable.',
      img: 'img/thanos.png',
      aparicion: '1973-02-01',
      casa: 'Marvel',
      teams: [],
      poderes: ["Fuerza sobrehumana", "Durabilidad extrema", "Control cósmico cuando tiene las gemas"],
      habilidades: ["Tácticas militares", "Manipulación psicológica"],
      debilidades: ["Obsesión por el equilibrio", "A veces subestima aliados/enemigos"],
      altura: '2.00 m',
      ocupacion: 'Conquistador / Titán',
      metricas: { fuerza: 98, velocidad: 40, inteligencia: 85 }
    },
    {
      nombre: 'Venom',
      alias: ['Eddie Brock', 'Venom', 'El Simbionte', 'Hombre Simbionte', 'Agente Venom'],
      bio: 'Simbionte alienígena que se une a hospedadores humanos, creando a Venom: fuerza, agilidad y camuflaje.',
      img: 'img/venom.png',
      aparicion: '1988-05-01',
      casa: 'Marvel',
      poderes: ["Fuerza aumentada", "Adherencia y camuflaje", "Regeneración"],
      habilidades: ["Caza y sigilo urbano"],
      debilidades: ["Frecuencia sonora elevada", "Contactos con fuego intenso"],
      altura: '2.00 m',
      ocupacion: 'Antihéroe / Simbionte',
      metricas: { fuerza: 85, velocidad: 60, inteligencia: 60 }
    }
  ];
  constructor() {
    console.log("Servicio listo para usarse");
  }
  getHeroes(): Heroe[] {
    // Asegurar que cada héroe tenga su índice para navegación
    this.heroes.forEach((h, i) => h.idx = i);
    return this.heroes;
  }
  getHeroe( idx: number ): Heroe{
    return this.heroes[idx];
  }
  getVillano( idx: number ): Heroe{
    return this.villanos[idx];
  }
  getVillanos(): Heroe[] {
    this.villanos.forEach((v, i) => v.idx = i);
    return this.villanos;
  }
  // Buscar en heroes y villanos por nombre o alias. Devuelve array de objetos con la ruta para enrutar correctamente.
  buscarHeroes( termino: string, universos: string[] | string = 'all' ): Array<{ item: Heroe; ruta: 'heroe' | 'villano'; idx: number }> {
    // support array or comma-separated string for universos
    const universosArr = Array.isArray(universos) ? universos : (('' + universos).split(',').map(s => s.trim()).filter(s => s.length > 0));
    const terminoNorm = (termino || '').toLowerCase().trim();
    const exactMatches: Array<{ item: Heroe; ruta: 'heroe' | 'villano'; idx: number }> = [];
    const partialMatches: Array<{ item: Heroe; ruta: 'heroe' | 'villano'; idx: number }> = [];
    const seen = new Set<string>();

    const tokensFrom = (text?: string): string[] => {
      if (!text) return [];
      // normalize and remove diacritics so searches are accent-insensitive
      const normalized = text.normalize('NFD').replace(/\p{Diacritic}/gu, '');
      // split on non-letter/number unicode characters
      return normalized.toLowerCase().split(/[^\p{L}\p{N}]+/gu).filter(t => t.length > 0);
    };

    const matchIn = (h: Heroe, idx: number, ruta: 'heroe'|'villano') => {
      // collect tokens from nombre and alias (alias might be a string or CSV)
      const nameTokens = tokensFrom(h.nombre);
      let aliasTokens: string[] = [];
      if (Array.isArray((h as any).alias)) {
        aliasTokens = ([] as string[]).concat(...((h as any).alias).map((a: string) => tokensFrom(a)));
      } else {
        aliasTokens = tokensFrom(h.alias as any);
      }

      const allTokens = [...nameTokens, ...aliasTokens];

      const idKey = `${ruta}:${idx}`;
      // exact token match (preferred)
      if (allTokens.some(t => t === terminoNorm)) {
        if (!seen.has(idKey)) {
          seen.add(idKey);
          h.idx = idx;
          exactMatches.push({ item: h, ruta, idx });
        }
        return;
      }

      // fallback: substring match in nombre o alias fields
      const nombre = (h.nombre || '').toLowerCase();
      const alias = (h.alias || '').toString().toLowerCase();
      if (nombre.indexOf(terminoNorm) >= 0 || (alias && alias.indexOf(terminoNorm) >= 0)) {
        if (!seen.has(idKey)) {
          seen.add(idKey);
          h.idx = idx;
          partialMatches.push({ item: h, ruta, idx });
        }
      }
    };

    this.heroes.forEach((h, i) => matchIn(h, i, 'heroe'));
    this.villanos.forEach((v, i) => matchIn(v, i, 'villano'));

    // apply universe filter if provided
    const combined = [...exactMatches, ...partialMatches];
    // if universosArr is empty or contains 'all' -> no filter
    if (!universosArr || universosArr.length === 0 || universosArr.includes('all')) return combined;

    // build filter: accept if any selected universe matches
    const selected = universosArr.map(u => u.toLowerCase());
    return combined.filter(r => {
      const casa = (r.item.casa || '').toLowerCase();
      const teams = Array.isArray(r.item.teams) ? r.item.teams.map(t => (t || '').toLowerCase()) : [];
      return selected.some(s => {
        if (s === 'avengers') {
          return teams.includes('avengers');
        }
        // match publisher
        if (s === casa) return true;
        // also match teams by name
        if (teams.includes(s)) return true;
        return false;
      });
    });

    // (filtered or combined already returned above)
  }
}
