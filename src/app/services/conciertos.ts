import { Injectable } from '@angular/core';

export interface Concierto {
  nombre: string;
  fecha: string;
  hora: string;
  ubicacion: string;
  imagen?: string;
  genero: string;
}

@Injectable({
  providedIn: 'root',
})
export class Conciertos {
  private conciertos: Concierto[] = [
    {
      nombre: 'DREAM THEATER EXPERIENCE',
      fecha: 'Sáb 08 de Nov de 2025',
      hora: '9:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Dream.webp',
      genero: 'Rock'
    },
    {
      nombre: 'EL MULU GOTA POR GOTA TOUR',
      fecha: 'Vie 14 de Nov de 2025',
      hora: '9:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Elmulu.webp',
      genero: 'Rap'
    },
    {
      nombre: 'EL ALDEANO',
      fecha: 'Vie 14 de Nov de 2025',
      hora: '10:00 PM',
      ubicacion: 'Pereira',
      imagen: 'Elaldeano.webp',
      genero: 'Rap'
    },
    {
      nombre: 'ADOLESCENTES DE VENEZUELA EN ZIPAQUIRÁ',
      fecha: 'Sáb 15 de Nov de 2025',
      hora: '8:00 PM',
      ubicacion: 'Zipaquirá',
      imagen: 'Adolecentes.webp',
      genero: 'Salsa'
    },
    {
      nombre: 'CACAO FEST',
      fecha: 'Sáb 15 de Nov de 2025',
      hora: '9:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Cacao.webp',
      genero: 'Festival'
    },
    {
      nombre: 'FREESTYLE MASTERS SERIES JORNADA 3',
      fecha: 'Dom 16 de Nov de 2025',
      hora: '7:30 PM',
      ubicacion: 'Barranquilla',
      imagen: 'Freestyle.webp',
      genero: 'Rap'
    },
    {
      nombre: 'JOSÉ Y EL TORO',
      fecha: 'Jue 20 de Nov de 2025',
      hora: '9:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Jose.webp',
      genero: 'Pop'
    },
    {
      nombre: 'KRIS R U.V.E.S',
      fecha: 'Vie 28 de Nov de 2025',
      hora: '6:00 PM',
      ubicacion: 'Bucaramanga',
      imagen: 'Kris.webp',
      genero: 'Reggaeton'
    },
    {
      nombre: 'ANIVERSARIO CRAZY SHOTS #3',
      fecha: 'Vie 28 de Nov de 2025',
      hora: '9:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Aniversario.webp',
      genero: 'Electrónica'
    },
    {
      nombre: 'NANPA BÁSICO PEREIRA',
      fecha: 'Sáb 29 de Nov de 2025',
      hora: 'Por confirmar',
      ubicacion: 'Pereira',
      imagen: 'Nampa.webp',
      genero: 'Rap'
    },
    {
      nombre: 'KRIS R EN VIVO',
      fecha: 'Sáb 29 de Nov de 2025',
      hora: '9:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Kris2.webp',
      genero: 'Reggaeton'
    },
    {
      nombre: 'LOS HISPANOS',
      fecha: 'Vie 05 de Dic de 2025',
      hora: '8:00 PM',
      ubicacion: 'Zipaquirá',
      imagen: 'Loshis.webp',
      genero: 'Salsa'
    },
    {
      nombre: 'HAMILTON EL AFROROCKSTAR',
      fecha: 'Sáb 06 de Dic de 2025',
      hora: '8:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Hamilton.webp',
      genero: 'Rock'
    },
    {
      nombre: 'RIKHTER LIVE ALL NIGHT LONG',
      fecha: 'Sáb 06 de Dic de 2025',
      hora: 'Por confirmar',
      ubicacion: 'Bogotá',
      imagen: 'Live.webp',
      genero: 'Electrónica'
    },
    {
      nombre: 'SANTIAGO CRUZ MEDELLIN',
      fecha: 'Vie 12 de Dic de 2025',
      hora: '8:00 PM',
      ubicacion: 'Medellín',
      imagen: 'Santiago.webp',
      genero: 'Pop'
    },
    {
      nombre: 'LOURDES SESSIONS: AEROPHON, CEJAZ NEGRAZ, RAP BANG CLUB, FLACO FLOW.',
      fecha: 'Sáb 13 de Dic de 2025',
      hora: '5:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Club.webp',
      genero: 'Rap'
    },
    {
      nombre: 'QUINCE DE CAMINOS LA GIRA',
      fecha: 'Sáb 13 de Dic de 2025',
      hora: '8:00 PM',
      ubicacion: 'Medellín',
      imagen: 'Quince.png',
      genero: 'Pop'
    },
    {
      nombre: 'BONANZA FESTIVAL 2026',
      fecha: 'Mié 04 de Mar de 2026',
      hora: '8:00 PM',
      ubicacion: 'Santa Marta',
      imagen: 'Bonanza.webp',
      genero: 'Festival'
    },
    {
      nombre: 'DOOM FESTIVAL 2026',
      fecha: 'Sáb 04 de Abr de 2026',
      hora: 'Por confirmar',
      ubicacion: 'Bogotá',
      imagen: 'Doom.webp',
      genero: 'Rock'
    },
    {
      nombre: 'EL TEMACH',
      fecha: 'Vie 10 de Abr de 2026',
      hora: '8:00 PM',
      ubicacion: 'Bogotá',
      imagen: 'Elte.webp',
      genero: 'Comedia'
    }
  ];

  constructor() {}

  getConcerts(): Concierto[] {
    return this.conciertos;
  }

  // Método adicional para obtener géneros únicos
  getGeneros(): string[] {
    const generosUnicos = new Set(this.conciertos.map(c => c.genero));
    return Array.from(generosUnicos).sort();
  }
}