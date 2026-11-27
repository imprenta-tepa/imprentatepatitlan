/* =========================================================
   CONFIANZA — testimonios, trabajos y enlace a Google
   =========================================================
   Las secciones "Trabajos realizados" y "Lo que dicen nuestros
   clientes" están ocultas por defecto. Se muestran solas cuando:

   1. mostrar: true
   2. Hay al menos 3 testimonios reales activos.
   3. Hay al menos 6 trabajos reales activos.

   Mientras un elemento tenga activo: false o placeholder: true,
   no se muestra. Así no se publican reseñas ni fotos inventadas.

   PARA ACTIVAR:
   1. Cambia mostrar a true.
   2. Reemplaza los datos TODO por contenido real y autorizado.
   3. Cambia activo a true y placeholder a false.
   4. Guarda las fotos en public/galeria/ con los nombres indicados.
   5. Haz commit en main; GitHub Actions publica public/ sin ejecutar nada.

   No se inventan nombres, reseñas ni fotos.
   ========================================================= */

window.CONFIANZA = {
  // TODO: cambiar a true cuando ya tengas testimonios y fotos reales.
  mostrar: false,

  // TODO: pegar aquí el enlace del perfil de Google Maps / reseñas.
  // Ejemplo: "https://g.page/r/TU-CODIGO/review"
  googleUrl: "",

  testimonios: [
    {
      nombre: "TODO: nombre real",
      negocio: "TODO: negocio real",
      texto: "TODO: copiar reseña real de Google/Facebook (con autorización).",
      foto: "",
      activo: false,
      placeholder: true
    },
    {
      nombre: "TODO: nombre real",
      negocio: "TODO: negocio real",
      texto: "TODO: copiar reseña real de Google/Facebook (con autorización).",
      foto: "",
      activo: false,
      placeholder: true
    },
    {
      nombre: "TODO: nombre real",
      negocio: "TODO: negocio real",
      texto: "TODO: copiar reseña real de Google/Facebook (con autorización).",
      foto: "",
      activo: false,
      placeholder: true
    }
  ],

  trabajos: [
    {
      imagen: "galeria/trabajo-01.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    },
    {
      imagen: "galeria/trabajo-02.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    },
    {
      imagen: "galeria/trabajo-03.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    },
    {
      imagen: "galeria/trabajo-04.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    },
    {
      imagen: "galeria/trabajo-05.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    },
    {
      imagen: "galeria/trabajo-06.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    },
    {
      imagen: "galeria/trabajo-07.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    },
    {
      imagen: "galeria/trabajo-08.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    },
    {
      imagen: "galeria/trabajo-09.webp",
      alt: "TODO: reemplazar por foto real. Describir pieza, material y uso.",
      pie: "",
      activo: false,
      placeholder: true
    }
  ]
};
