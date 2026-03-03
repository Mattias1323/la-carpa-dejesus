/* ================================================================
   LA CARPA DE JESÚS — FUNCIONAMIENTO.js
   ✅ Placeholders de imagen elegantes en lugar de emojis sueltos
================================================================ */

/* ----------------------------------------------------------------
   1. DATOS DE ORACIONES
   ✅ Para poner tu imagen en el BANNER de categoría:
      imagen: "nombre-del-archivo.png"

   ✅ Para poner imagen en cada TARJETA de oración:
      imagen: "nombre-del-archivo.png"
      Si dejas imagen: "" → se muestra el placeholder con borde punteado
---------------------------------------------------------------- */
const datos = {

  finanzas: {
    name: "Prosperidad Financiera",
    emoji: "💰",
    imagen: "Finanza_banner.jpg",   /* ✅ ej: "finanzas-banner.png" */
    prayers: [
      {
        title: "Oración para salir de las deudas",
        emoji: "🙏",
        imagen: "oración_para_salir_de_las_deudas.png",  /* ✅ ej: "deudas.png" */
        text: " Dios quiere que tú prosperes. Sus promesas lo confirman. Derramaré bendición hasta que sobreabunde. Bendeciré la obra de tus manos. Prestarás a las naciones y no pedirás prestado. Supliré todo lo que te falta de acuerdo a mi riqueza. Pídele en el nombre de Jesús (la llave). Hasta ahora no has pedido nada en mi Nombre. Pide y recibirás. Porque todo el que pide recibe. No es por tus méritos. Jesús pagó el precio en la cruz. No mires cuán difícil es. No importa cuán grande es la deuda o necesidad, Dios es más grande que cualquier necesidad/cifra de dinero. Fortalece tu FE. Mira la riqueza, la abundancia de Dios. Si Él entregó a Jesús por ti, ¿cómo no proveerá con Jesús todo lo demás? En lugar de desesperarte, agradécele de antemano por su provisión. Repite esta oración de poder todos los días. Dios mío, perdóname por endeudarme y no confiar en tu provisión. En el NOMBRE de JESÚS, ayúdame a pagar las deudas y que me paguen lo que me deben. Saca de raíz toda atadura de deudas y toda fuga de dinero. Te pido un ingreso nuevo de parte tuya. Recibo tu sabiduría para administrar mi casa/trabajo/negocio. Soy libre. Gracias Señor. "
      },
      {
        title: "Oración por un trabajo nuevo",
        emoji: "💼",
        imagen: "Trabajo_nuevo.jpg",
        text: " Amado Padre Celestial, hoy me acerco a Ti con humildad y fe en el nombre de Jesús. Reconozco que Tú eres mi fuente, mi proveedor y el dueño de todas las oportunidades. En Tus manos pongo mi presente y mi futuro laboral. Te pido que abras las puertas correctas para un trabajo nuevo, estable y bendecido, un lugar preparado por Ti donde mis capacidades sean valoradas, donde pueda crecer con dignidad y aportar con excelencia. Declaro que recibo un empleo conforme a Tu voluntad, lleno de favor, paz y provisión. Aparta de mí toda ansiedad, temor y desaliento, y revísteme de sabiduría, gracia y buen entendimiento delante de quienes toman decisiones. Ordena cada entrevista, cada paso y cada respuesta para que todo obre para bien. Confío en que Tú suples mis necesidades y cuidas de mi hogar, y aun antes de verlo te doy gracias porque ya estás obrando a mi favor. Lo creo, lo declaro y lo recibo todo en el nombre poderoso de Jesús. Amén. "
      },
      {
        title: "Oración por las finanzas del hogar",
        emoji: "🏡",
        imagen: "Finanza_familiar.jpg",
        text: " Amado Padre Celestial, vengo delante de Ti en el nombre de Jesús, reconociendo que Tú eres el dueño de todo y la fuente de nuestra provisión. Hoy pongo en Tus manos las finanzas de mi hogar y confío plenamente en Tu cuidado. Te pido que ordenes nuestros ingresos y gastos, que traigas sabiduría para administrar correctamente cada recurso y que quites toda preocupación, escasez y desorden. Abre las puertas de provisión, bendice el trabajo de nuestras manos y permite que nada falte en nuestra casa. Saca de raíz toda deuda, toda mala administración y toda fuga de dinero, y enséñanos a vivir con prudencia, responsabilidad y gratitud. Declaro que en este hogar hay paz, equilibrio y bendición, que aprendemos a ahorrar, a suplir nuestras necesidades y a compartir con generosidad. Confiamos en que Tú suples todo conforme a Tus riquezas en gloria, y desde ahora te damos gracias porque ya estás obrando a nuestro favor. Lo creemos, lo declaramos y lo recibimos todo en el nombre poderoso de Jesús. Amén. "
      }
    ]
  },

  salud: {
    name: "Salud y Sanación",
    emoji: "🕊️",
    imagen: "fortaleza_1.jpg",
    prayers: [
      {
        title: "Oración por un familiar enfermo",
        emoji: "💚",
        imagen: "visita.png",
        text: " Dios mío, hoy vengo delante de Ti con fe y confianza en el nombre de Jesús. Pongo en Tus manos la vida de mi familiar enfermo. Tú conoces su cuerpo, su dolor y su necesidad. Declaro que Tu poder sanador lo cubre ahora mismo, que toda enfermedad retrocede y que la salud comienza a restaurarse desde la raíz. Fortalece su cuerpo, renueva sus fuerzas y llena su corazón de paz y esperanza. Quita todo temor, angustia y desesperación. Creo que Tú tienes la última palabra y que Tu voluntad es vida, sanidad y restauración. Lo recibo no por méritos humanos, sino por la obra perfecta de Jesús. Amén. "
      },
      {
        title: "Oración por la salud en mi hogar",
        emoji: "🤍",
        imagen: "hogar.png",
        text: " Padre Celestial, en el nombre de Jesús, declaro que mi hogar está bajo Tu protección. Cierro la puerta a toda enfermedad, contagio y debilidad física. Declaro que en esta casa habita Tu paz, Tu presencia y Tu sanidad. Cubre a cada miembro de mi familia con Tu mano poderosa y guarda nuestros cuerpos, mentes y corazones. Renueva nuestras fuerzas cada día y danos hábitos de vida que honren el cuerpo que Tú nos diste. Mi hogar es un lugar de vida, descanso y bienestar. Lo creo, lo declaro y lo recibo en el nombre de Jesús. Amén. "
      },
      {
        title: "Oración de gratitud por la salud",
        emoji: "🌸",
        imagen: "sano.jpeg",
        text: " Gracias, Señor, por el don de la vida y por la salud que nos regalas cada día. Gracias por cada respiración, por cada paso y por la fortaleza que muchas veces damos por sentada. Reconozco que todo lo bueno viene de Ti. Aun en los momentos difíciles, confío en que Tú estás obrando para bien. Te doy gracias por la sanidad recibida, por la que está en proceso y por la que vendrá. Vivo agradecido, confiado y en paz, sabiendo que Tú cuidas de nosotros. En el nombre de Jesús, amén. "
      }
    ]
  },

  familia: {
    name: "Familia",
    emoji: "🏠",
    imagen: "Familia_banner.jpg",
    prayers: [
      {
        title: "Oración por la unidad familiar",
        emoji: "❤️",
        imagen: "oración_para_la_familia_feliz.png",
        text: " Amado Padre Celestial: Creo que Jesucristo pagó por mis pecados al morir en la cruz. El resucitó para darme una nueva vida. Ahora Él es Rey y mi Señor. Yo creo tu promesa: Serás salvo tú y toda tu casa; y que vuelvas el corazón de los hijos a los padres y los padres a los hijos. Yo recibo esa Restauración Familiar. Lleno mi corazón con tu Espíritu Santo y mi casa con tu poder transformador. En el nombre de Jesús. Amén."
      },
      {
        title: "Oración por los hijos",
        emoji: "👶",
        imagen: "Familia_hijos.jpg",
        text: "Amado Padre Celestial, hoy vengo delante de Ti en el nombre de Jesús. Creo en Tus promesas y las recibo con fe. Declaro que mis hijos pertenecen a Ti, que están bajo Tu cuidado y Tu protección. Creo que Jesucristo es su Salvador y Señor, y que Tú guardas sus vidas en todo tiempo. Señor, vuelve el corazón de mis hijos hacia Ti y también hacia nosotros como padres. Quita toda rebeldía, confusión, temor y mal camino. Sana sus corazones, sus pensamientos y sus emociones. Derrama Tu Espíritu Santo sobre ellos, guíalos con Tu sabiduría y enséñales el camino correcto. Declaro que mis hijos caminan en verdad, en amor y en obediencia. Serán hombres y mujeres de bien, llenos de Tu paz y de Tu propósito. Los cubro con la sangre de Jesucristo y reclamo para ellos salvación, protección y bendición. Padre, pongo sus vidas en Tus manos. Confío en que Tú obras aun cuando no lo veo. Recibo esta promesa y descanso en Ti. Lo creo y lo recibo todo en el nombre de Jesús. Amén."
      },
      {
        title: "Oración por el matrimonio",
        emoji: "💍",
        imagen: "oración_para_recuperar_el_amor_de_tu_esposo(a).png",
        text: "Jesús nos dejó promesas para cada necesidad y la autorización para reclamarlas en SU NOMBRE (La Llave) 1. Memorice las promesas, repitiéndolas en voz alta hasta comprenderlas:* “Cree en el Señor Jesucristo y serás salvo tú y toda tu casa” “Volveré el corazón de los padres a los hijos y de los hijos a los padres” “Todo lo que pidan al Padre en mi Nombre, se los dará” (Autorización) “El Espíritu Santo, a quien mi Padre enviará en mi Nombre, Él les enseñará todas las cosas y les recordará todo lo que les he dicho”  2. Imagínese su familia unida y llena de amor. Dios lo ha prometido y lo cumple cuando lo pedimos en el nombre de JESÚS. 3. Repita en voz alta esta declaración hasta que reciba. Dios mío, creo tu promesa. Renuncio a todo resentimiento contra mis hijos, mi esposa (o). Perdóname el daño que les hice. Reclamo el amor de ellos. Urgentemente, derrama tu Espíritu Santo en mi vida y ayúdame a agradarte a ti. Lo recibo todo en el nombre de Jesús."
      },
      
    ]
  },

  paz: {
    name: "Mi Espacio de Fe",
    emoji: "☮️",
    imagen: "fortaleza_1.jpg",
    prayers: [
      {
        title: "Oración para ser libre",
        emoji: "🌊",
        imagen: "oración_para_ser_libre_totalmente.png",
        text: " Amado Padre Celestial, creo en Jesús. Con su muerte Él pagó por mis pecados. Tú lo resucitaste y ahora es el Rey de reyes. Ato todo espíritu de vicio y lo echo fuera de mi vida en el Poderoso Nombre de Jesús. Yo declaro que el gusto por el vicio se va y no vuelve nunca más. Ese vacío, llénalo con el Espíritu Santo que Jesús nos prometió. Lo recibo en el nombre de Jesús. Amén. "
      },
      {
        title: "Oración para tener exito",
        emoji: "⚡",
        imagen: "oración_para_tener_exito.png",
        text: " Dios te promete: “Para ti tengo planes de *BIENESTAR* y no de calamidad, de *ABUNDANCIA* y no de pobreza, de *SABIDURÍA* y no de insensatez, para que tengas un buen futuro.” *JESÚS enseñó CÓMO:* Cuando venga el Espíritu Santo, recibirás el Poder milagroso de Dios para que todo te salga bien. Él te enseñará todas las cosas. “Hasta ahora no has pedido nada en mi Nombre. Pide y *RECIBIRÁS.” 1. **RECLAMA* el Espíritu Santo. Lo recibes al instante. No viene por tus méritos sino porque *JESÚS* lo ordenó. Él dijo: “TODO el que pide, recibe.” 2. *Cambia tu manera de pensar.* Rechaza todo pensamiento y recuerdo negativo. Ponte metas altas. Mírate próspero, sano, exitoso, victorioso y con una familia feliz. 3. Todos los días, háblale: Amado Espíritu Santo, en el nombre de Jesús, te recibo en mi vida para ser un vencedor. Llena mi mente y corazón. Renuncio a los malos hábitos, actitudes y palabras que están en contra mía. Echo fuera todo *TEMOR, **DERROTA* y baja autoestima. *GUÍAME. Dame tu sabiduría e inspiración para abrir puertas cerradas, para mover montañas, para ver el **FAVOR* de Dios en *TODO* lo que haga. Protege mi familia, prospérame en mi trabajo y sana mi cuerpo. Quiero disfrutar todo lo que Dios me da. "
      },
      {
        title: "Oración para dejar atras el fracaso",
        emoji: "🤝",
        imagen: "oración_para_la_incertidumbre_mujeres.png",
        text: " Jesús nos dejó promesas para cada necesidad y la autorización para reclamarlas en *SU NOMBRE (La Llave). 1. Memorice las promesas, repitiéndolas en voz alta hasta comprenderlas: “El Espíritu Santo, a quien mi Padre enviará en mi Nombre, Él les enseñará todas las cosas y les recordará todo lo que les he dicho.” “Y recibirán **PODER* cuando venga sobre Uds. el Espíritu Santo.” “Todo lo que pidan al Padre en mi Nombre, se los dará.” (Autorización) La Biblia. 2. Imagine una *NUEVA VIDA de VICTORIA y PAZ. Dios lo ha prometido y lo cumple cuando lo pedimos en el nombre de **JESÚS. 3. Repita en voz alta esta declaración todos los días. Dios mío, renuncio a todo lo que no te agrada de mi vida y recibo hoy la promesa del Espíritu Santo. Él será mi guía, me recordará lo que Jesús enseñó y me dará el **PODER* para tener victoria sobre mis debilidades y para andar en el favor de Dios todos los días de mi vida. Lo recibo no por mis méritos sino porque vengo en el nombre de *JESÚS*. "
      }
    ]
  },

  peticion: {
    name: "Petición",
    emoji: "🙏",
    imagen: "Rezo.jpeg",
    prayers: [
      {
        title: "Petición para mejorar las notas",
        emoji: "⭐",
        imagen: "oración_para_mejorar_las_notas.png",
        text: " Jesús nos dejó promesas para cada necesidad y la autorización para reclamarlas en *SU NOMBRE (La Llave)* -1. Memoriza las promesas, repitiéndolas en voz alta hasta comprenderlas: “El Espíritu Santo, a quien DIOS enviará en mi Nombre, Él les enseñará todas las cosas y les recordará todo lo que les he dicho.” “Todo lo que pidan al Padre en mi Nombre, se los dará.”  2. Imagínate con las notas más altas. Dios ha prometido ayudarte y cumple cuando lo pedimos en el nombre de JESÚS. 3. Repite en voz alta esta declaración todos los días. Dios mío, recibo hoy el Espíritu Santo de la promesa, para ayudarme a tener éxito en todo lo que haga, para abrir las puertas cerradas, para tener el favor de Dios siempre, para enseñarme y recordarme todas las cosas de acuerdo a la promesa de Jesús. *Rompo todo bloqueo mental. Recibo una mente nueva, sana, despierta, inteligente, diligente y llena de sabiduría en el nombre de Jesucristo. Gracias Señor. "
      },
      {
        title: "Petición para fortalecer",
        emoji: "🧭",
        imagen: "oración_para_fortalecer.png",
        text: " Amado Padre, creo que Jesucristo es mi Salvador y Señor. Él murió por mi pecado, resucitó y ahora es Rey de Reyes. Yo me arrepiento de mis pecados y te pido que me bautices con tu Espíritu Santo, tu poder transformador. Él me guiará, me enseñará y me dará poder para cambiar. Lo creo y lo recibo en el nombre de Jesucristo, tu Hijo. Amén "
      },
      {
        title: "Petición para una vida victoriosa",
        emoji: "🛡️",
        imagen: "oración_para_la_incertidumbre_hombres.png",
        text: " Jesús nos dejó promesas para cada necesidad y la autorización para reclamarlas en *SU NOMBRE (La Llave)* 1. Memorice las promesas, repitiéndolas en voz alta hasta comprenderlas: “El Espíritu Santo, a quien mi Padre enviará en mi Nombre, Él les enseñará todas las cosas y les recordará todo lo que les he dicho.” “Y recibirán *PODER* cuando venga sobre Uds. el Espíritu Santo.” “Todo lo que pidan al Padre en mi Nombre, se los dará.” 2. Imagine una NUEVA VIDA de VICTORIA y PAZ. Dios lo ha prometido y lo cumple cuando lo pedimos en el nombre de JESÚS. 3. Repita en voz alta esta declaración todos los días. Dios mío, renuncio a todo lo que no te agrada de mi vida y recibo hoy la promesa del Espíritu Santo. Él será mi guía, me recordará lo que Jesús enseñó y me dará el *PODER* para tener victoria sobre mis debilidades y para andar en el favor de Dios todos los días de mi vida. Lo recibo no por mis méritos sino porque vengo en el nombre de JESÚS."
      },
    ]
  },

};

/* ----------------------------------------------------------------
   2. MÚSICA DE FONDO
   ✅ Cambia el volumen: 0.0 = mudo · 1.0 = máximo
---------------------------------------------------------------- */
const VOLUMEN_MUSICA = 0.20;
let _introActivo = true; // mientras el intro está activo, no arrancar música

function pausarMusica() {
  const musica = document.getElementById('musica-fondo');
  if (musica && !musica.paused) musica.pause();
}

function reanudarMusica() {
  const musica = document.getElementById('musica-fondo');
  if (musica && musica.paused) musica.play().catch(() => {});
}

function iniciarMusica() {
  _introActivo = false;
  const musica = document.getElementById('musica-fondo');
  if (musica) {
    musica.volume = VOLUMEN_MUSICA;
    /* La música arranca al primer click DESPUÉS del intro */
    document.addEventListener('click', () => {
      if (musica.paused) musica.play().catch(() => {});
    }, { once: true });
  }
}

window.addEventListener('load', () => {
  const musica = document.getElementById('musica-fondo');
  if (musica) {
    musica.volume = VOLUMEN_MUSICA;
    /* No arrancar música todavía — esperar a que termine el intro */
  }
});

/* ----------------------------------------------------------------
   3. VIDEO INTRO → luego PANTALLA DE CARGA
---------------------------------------------------------------- */
let _controlesTimer = null;
let _introTerminado = false;

function iniciarLoader() {
  if (_introTerminado) return;
  _introTerminado = true;
  document.body.style.overflow = '';
  const loader = document.getElementById('loader');
  loader.style.display = 'flex';
  setTimeout(() => {
    loader.classList.add('fade-out');
    setTimeout(() => {
      loader.style.display = 'none';
      document.getElementById('bienvenida').classList.remove('hidden');
    }, 700);
  }, 2500);
}

function terminarIntro() {
  const wrap  = document.getElementById('intro-video-wrap');
  const video = document.getElementById('intro-video');
  video.pause();
  wrap.classList.add('fade-out');
  setTimeout(() => {
    wrap.style.display = 'none';
    iniciarMusica(); // música empieza después del intro
    iniciarLoader();
  }, 800);
}

function togglePausa() {
  const video = document.getElementById('intro-video');
  const btn   = document.getElementById('btn-pausa');
  const playC = document.getElementById('intro-play-center');
  if (video.paused) {
    video.play();
    btn.textContent = '⏸';
    playC.classList.remove('visible');
  } else {
    video.pause();
    btn.textContent = '▶';
    playC.classList.add('visible');
  }
}

function mostrarControles() {
  const ctrl = document.getElementById('intro-controles');
  ctrl.classList.add('visible');
  clearTimeout(_controlesTimer);
  /* Ocultar automáticamente después de 3 segundos */
  _controlesTimer = setTimeout(() => {
    const video = document.getElementById('intro-video');
    if (!video.paused) ctrl.classList.remove('visible');
  }, 3000);
}

window.addEventListener('load', () => {
  const video    = document.getElementById('intro-video');
  const wrap     = document.getElementById('intro-video-wrap');
  const playC    = document.getElementById('intro-play-center');

  document.getElementById('loader').style.display = 'none';
  document.body.style.overflow = 'hidden';

  /* Intentar autoplay con sonido */
  video.play().then(() => {
    /* Autoplay funcionó — mostrar controles brevemente al inicio */
    mostrarControles();
  }).catch(() => {
    /* Autoplay bloqueado — mostrar botón de play inicial */
    const btnInicial = document.getElementById('intro-play-inicial');
    btnInicial.style.display = 'block';
    btnInicial.onclick = () => {
      video.play().then(() => {
        btnInicial.style.display = 'none';
        mostrarControles();
      });
    };
  });

  /* Click en el botón play del centro */
  playC.onclick = () => {
    video.play();
    document.getElementById('btn-pausa').textContent = '⏸';
    playC.classList.remove('visible');
    mostrarControles();
  };

  /* Cuando termina → loader */
  video.addEventListener('ended', terminarIntro);

  /* Si el archivo no existe → saltar al loader */
  video.addEventListener('error', () => {
    wrap.style.display = 'none';
    iniciarLoader();
  });
});

/* ----------------------------------------------------------------
   4. NAVEGACIÓN ENTRE PANTALLAS
---------------------------------------------------------------- */
function ocultarTodas() {
  ['bienvenida','principal','pantalla-oraciones','pantalla-fotos','pantalla-videos','pantalla-listado']
    .forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });
}

function mostrarPantalla(id) {
  ocultarTodas();
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  el.style.opacity = '0';
  el.style.transition = 'opacity 0.4s ease';
  setTimeout(() => { el.style.opacity = '1'; }, 30);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function entrar() {
  mostrarPantalla('principal');
  history.pushState({ pantalla: 'principal' }, '', '#inicio');
}

function mostrarSeccion(seccion) {
  mostrarPantalla('pantalla-' + seccion);
  history.pushState({ pantalla: seccion }, '', '#' + seccion);
}

function volverAlPrincipal() {
  mostrarPantalla('principal');
  history.pushState({ pantalla: 'principal' }, '', '#inicio');
}

function volverAOraciones() {
  mostrarPantalla('pantalla-oraciones');
  history.pushState({ pantalla: 'oraciones' }, '', '#oraciones');
}

function mostrarCategoria(key) {
  const cat = datos[key];
  document.getElementById('listado-titulo-cat').textContent = cat.name;

  const banner = document.getElementById('listado-banner-img');
  if (cat.imagen && cat.imagen !== '') {
    banner.innerHTML = `<img src="${escHTML(cat.imagen)}" alt="${escHTML(cat.name)}" onerror="this.style.display='none'">`;
  } else {
    banner.innerHTML = `
      <div class="banner-placeholder">
        <div class="placeholder-icon">${cat.emoji}</div>
        <span>${escHTML(cat.name.toLowerCase().replace(/ /g, '-'))}-banner.png</span>
      </div>`;
  }

  generarTarjetas(cat.prayers);
  mostrarPantalla('pantalla-listado');
  history.pushState({ pantalla: 'listado', categoria: key }, '', '#listado');
}

/* ----------------------------------------------------------------
   MANEJO DE LA FLECHA "ATRÁS" DEL NAVEGADOR Y DEL CELULAR
---------------------------------------------------------------- */
window.addEventListener('popstate', (e) => {
  const state = e.state;
  if (!state) {
    ocultarTodas();
    document.getElementById('bienvenida').classList.remove('hidden');
    return;
  }
  if (state.pantalla === 'principal')  { mostrarPantalla('principal'); }
  if (state.pantalla === 'oraciones')  { mostrarPantalla('pantalla-oraciones'); }
  if (state.pantalla === 'fotos')      { mostrarPantalla('pantalla-fotos'); }
  if (state.pantalla === 'videos')     { mostrarPantalla('pantalla-videos'); }
  if (state.pantalla === 'listado' && state.categoria) { mostrarCategoria(state.categoria); }
});

/* ----------------------------------------------------------------
   5. TARJETAS FLIP
   Frente: placeholder de imagen elegante o foto real + título
   Atrás:  oración completa + botones
---------------------------------------------------------------- */
function generarTarjetas(oraciones) {
  const grid = document.getElementById('oraciones-grid');
  grid.innerHTML = '';

  oraciones.forEach((oracion, index) => {

    const textoWa = encodeURIComponent(
      `✝ ${oracion.title}\n\n${oracion.text}\n\n— La Carpa de Jesús\n🌐 https://la-carpa-dejesus.netlify.app/`
    );

    /* Parte superior del frente: imagen real o placeholder */
    let parteVisual = '';
    if (oracion.imagen && oracion.imagen !== '') {
      parteVisual = `
        <div class="flip-foto-wrap">
          <img src="${escHTML(oracion.imagen)}"
               alt="${escHTML(oracion.title)}"
               class="flip-foto"
               onerror="this.parentElement.style.display='none'">
        </div>
      `;
    } else {
      /* Placeholder con borde punteado y nombre de archivo sugerido */
      const nombreArchivo = oracion.title
        .toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9 ]/g, '')
        .replace(/ +/g, '-')
        .substring(0, 20) + '.png';

      parteVisual = `
        <div class="flip-emoji-wrap">
          <div class="flip-emoji-icon">${escHTML(oracion.emoji)}</div>
          <span class="flip-emoji-label">${escHTML(nombreArchivo)}</span>
        </div>
      `;
    }

    const card = document.createElement('div');
    card.className = 'flip-card';
    card.style.animationDelay = `${index * 0.09}s`;

    card.innerHTML = `
      <div class="flip-card-inner">

        <!-- FRENTE -->
        <div class="flip-frente" onclick="voltear(this)">
          ${parteVisual}
          <div class="flip-frente-info">
            <h3>${escHTML(oracion.title)}</h3>
            <p class="flip-hint">✦ toca para leer la oración ✦</p>
          </div>
        </div>

        <!-- ATRÁS -->
        <div class="flip-atras">
          <h3>${escHTML(oracion.title)}</h3>
          <p>${escHTML(oracion.text)}</p>
          <div class="flip-acciones">
            <a class="flip-compartir"
               href="https://wa.me/?text=${textoWa}"
               target="_blank"
               rel="noopener noreferrer">
              💬 Compartir
            </a>
            <button class="flip-cerrar" onclick="cerrar(this)">
              ↩ Cerrar
            </button>
          </div>
        </div>

      </div>
    `;

    grid.appendChild(card);
  });
}

function voltear(frente) {
  const cardActiva = frente.closest('.flip-card');
  const todasLasCards = document.querySelectorAll('.flip-card');

  /* Oculta todas las demás tarjetas */
  todasLasCards.forEach(card => {
    if (card !== cardActiva) {
      card.classList.add('card-oculta');
    }
  });

  /* Voltea la tarjeta seleccionada */
  cardActiva.classList.add('volteada');

  /* Sube la página para que la tarjeta quede visible arriba */
  setTimeout(() => {
    cardActiva.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function cerrar(btn) {
  const cardActiva = btn.closest('.flip-card');
  const todasLasCards = document.querySelectorAll('.flip-card');

  /* Voltea de vuelta al frente */
  cardActiva.classList.remove('volteada');

  /* Muestra todas las tarjetas de nuevo con pequeño retraso */
  setTimeout(() => {
    todasLasCards.forEach(card => {
      card.classList.remove('card-oculta');
    });
  }, 400);
}

/* ----------------------------------------------------------------
   VISOR DE VIDEO — Modal pantalla completa
---------------------------------------------------------------- */
function abrirVideo(src) {
  const modal  = document.getElementById('modal-video');
  const player = document.getElementById('modal-video-player');
  player.src = src;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  pausarMusica();
  player.play();
}

function cerrarVideo() {
  const modal  = document.getElementById('modal-video');
  const player = document.getElementById('modal-video-player');
  player.pause();
  player.src = '';
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  reanudarMusica();
}

/* ----------------------------------------------------------------
   VISOR DE IMAGEN — con flechas de navegación
---------------------------------------------------------------- */
let _fotosLista = [];   // lista de srcs de fotos en el grid
let _fotoActual = 0;    // índice actual

function abrirImagen(src) {
  const modal = document.getElementById('modal-imagen');
  const img   = document.getElementById('modal-img');

  /* Construir lista de fotos desde los foto-slot con imagen */
  const slots = document.querySelectorAll('#pantalla-fotos .foto-slot img');
  if (slots.length > 0) {
    _fotosLista = Array.from(slots).map(i => i.src);
    _fotoActual = _fotosLista.findIndex(s => s.includes(src.split('/').pop()));
    if (_fotoActual < 0) _fotoActual = 0;
  } else {
    /* Si no hay fotos en grid (logo del header, etc.) */
    _fotosLista = [src];
    _fotoActual = 0;
  }

  img.src = _fotosLista[_fotoActual];
  actualizarContador();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  history.pushState({ modal: 'imagen' }, '', '#foto');
}

function navegarFoto(dir) {
  if (_fotosLista.length <= 1) return;
  _fotoActual = (_fotoActual + dir + _fotosLista.length) % _fotosLista.length;
  const img = document.getElementById('modal-img');
  img.style.opacity = '0';
  img.style.transition = 'opacity 0.2s ease';
  setTimeout(() => {
    img.src = _fotosLista[_fotoActual];
    img.style.opacity = '1';
    actualizarContador();
  }, 150);
}

function actualizarContador() {
  const contador = document.getElementById('modal-contador');
  if (contador && _fotosLista.length > 1) {
    contador.textContent = `${_fotoActual + 1} / ${_fotosLista.length}`;
    contador.style.display = 'block';
  } else if (contador) {
    contador.style.display = 'none';
  }
}

function cerrarImagen() {
  const modal = document.getElementById('modal-imagen');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  if (location.hash === '#foto') history.back();
}

/* Teclas: ESC cierra, flechas navegan */
document.addEventListener('keydown', e => {
  const modal = document.getElementById('modal-imagen');
  if (!modal || modal.classList.contains('hidden')) return;
  if (e.key === 'Escape')      cerrarImagen();
  if (e.key === 'ArrowLeft')   navegarFoto(-1);
  if (e.key === 'ArrowRight')  navegarFoto(1);
});

/* Swipe en celular */
let _touchStartX = 0;
document.addEventListener('touchstart', e => {
  _touchStartX = e.touches[0].clientX;
}, { passive: true });

document.addEventListener('touchend', e => {
  const modal = document.getElementById('modal-imagen');
  if (!modal || modal.classList.contains('hidden')) return;
  const diff = _touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) navegarFoto(diff > 0 ? 1 : -1);
});

/* Botón atrás del celular/Chrome cierra el modal */
window.addEventListener('popstate', (e) => {
  const modal = document.getElementById('modal-imagen');
  if (modal && !modal.classList.contains('hidden')) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    return;
  }
  /* navegación normal de pantallas */
  const state = e.state;
  if (!state) { ocultarTodas(); document.getElementById('bienvenida').classList.remove('hidden'); return; }
  if (state.pantalla === 'principal')  mostrarPantalla('principal');
  if (state.pantalla === 'oraciones')  mostrarPantalla('pantalla-oraciones');
  if (state.pantalla === 'fotos')      mostrarPantalla('pantalla-fotos');
  if (state.pantalla === 'videos')     mostrarPantalla('pantalla-videos');
  if (state.pantalla === 'listado' && state.categoria) mostrarCategoria(state.categoria);
});

/* ----------------------------------------------------------------
   6. TOAST
---------------------------------------------------------------- */
function mostrarToast(mensaje) {
  const toast = document.getElementById('toast');
  toast.textContent = mensaje;
  toast.classList.add('visible');
  setTimeout(() => toast.classList.remove('visible'), 3500);
}

/* ----------------------------------------------------------------
   7. SEGURIDAD — XSS prevention
---------------------------------------------------------------- */
function escHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* ----------------------------------------------------------------
   8. ACCESIBILIDAD — Teclado
---------------------------------------------------------------- */
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('keypress', e => {
    if (e.key === 'Enter' || e.key === ' ') card.click();
  });
});
