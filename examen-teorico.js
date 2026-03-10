/**
 * Examen teórico interactivo – Simulador en popup modal
 * 20 preguntas de opción múltiple, una por pantalla, barra de progreso y resultado final.
 */

(function () {
    'use strict';

    // ========== Preguntas del examen (20 preguntas, 4 opciones cada una) ==========
    var PREGUNTAS = [
        {
            texto: '¿Qué significa una señal triangular con borde rojo y fondo blanco?',
            opciones: ['Información', 'Obligación', 'Prevención', 'Prohibición'],
            correcta: 2
        },
        {
            texto: 'En una vía con límite de 60 km/h, ¿cuál es la velocidad máxima permitida para un vehículo particular?',
            opciones: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
            correcta: 1
        },
        {
            texto: '¿Qué debe hacer el conductor al aproximarse a un paso peatonal sin semáforo?',
            opciones: ['Acelerar para cruzar rápido', 'Ceder el paso al peatón', 'Tocar bocina', 'Cambiar de carril'],
            correcta: 1
        },
        {
            texto: 'El cinturón de seguridad es obligatorio para:',
            opciones: ['Solo el conductor', 'Solo en vías rápidas', 'Conductor y pasajeros en asientos con cinturón', 'Solo en la noche'],
            correcta: 2
        },
        {
            texto: '¿Qué indica una luz amarilla intermitente en un semáforo?',
            opciones: ['Alto obligatorio', 'Precaución, reducir velocidad', 'Paso permitido', 'Solo giro a la derecha'],
            correcta: 1
        },
        {
            texto: 'En una intersección sin señales, ¿quién tiene prioridad?',
            opciones: ['El vehículo más grande', 'El que llega primero', 'El vehículo que viene por la derecha', 'El que toca bocina'],
            correcta: 2
        },
        {
            texto: '¿Cuál es la distancia mínima recomendada entre vehículos en circulación?',
            opciones: ['Un metro', 'Dos segundos respecto al vehículo anterior', 'Cinco metros', 'No hay recomendación'],
            correcta: 1
        },
        {
            texto: 'Está prohibido conducir bajo los efectos de:',
            opciones: ['Café', 'Agua', 'Bebidas alcohólicas o sustancias psicoactivas', 'Comida'],
            correcta: 2
        },
        {
            texto: 'La señal de "PARE" obliga al conductor a:',
            opciones: ['Reducir la velocidad', 'Detenerse por completo y ceder el paso', 'Solo en la noche', 'Acelerar'],
            correcta: 1
        },
        {
            texto: '¿Qué significa una línea amarilla continua en el centro de la vía?',
            opciones: ['Puede adelantar', 'No debe cruzar para adelantar', 'Vía de un solo sentido', 'Zona de parqueo'],
            correcta: 1
        },
        {
            texto: 'En caso de accidente, el conductor debe:',
            opciones: ['Seguir su camino', 'Detenerse, prestar ayuda y dar información', 'Solo llamar después de irse', 'No involucrarse'],
            correcta: 1
        },
        {
            texto: 'Los niños menores de 10 años deben viajar en:',
            opciones: ['El asiento delantero', 'Asiento trasero con sistema de retención según su edad', 'En brazos de un adulto', 'Sin restricción'],
            correcta: 1
        },
        {
            texto: '¿Qué indica un círculo rojo con una franja diagonal blanca sobre un vehículo dibujado?',
            opciones: ['Estacionamiento permitido', 'Prohibido el paso de vehículos', 'Vía solo peatonal', 'Zona de carga'],
            correcta: 1
        },
        {
            texto: 'El uso del celular mientras se conduce está:',
            opciones: ['Permitido con manos libres', 'Permitido solo en semáforos', 'Prohibido', 'Permitido a baja velocidad'],
            correcta: 2
        },
        {
            texto: 'En una vía con dos carriles por sentido, el carril izquierdo se utiliza para:',
            opciones: ['Estacionar', 'Circular más lento', 'Adelantar y circulación normal', 'Solo emergencias'],
            correcta: 2
        },
        {
            texto: 'Las luces direccionales deben usarse para:',
            opciones: ['Iluminar de noche', 'Indicar cambio de dirección o de carril', 'Advertir frenado', 'Ninguna de las anteriores'],
            correcta: 1
        },
        {
            texto: '¿Qué debe hacer si su vehículo se descompone en una vía?',
            opciones: ['Dejarlo en el carril', 'Sacarlo de la vía, señalizar y pedir ayuda', 'Abandonarlo', 'Repararlo en el carril'],
            correcta: 1
        },
        {
            texto: 'La licencia de conducción es un documento que:',
            opciones: ['Solo identifica', 'Autoriza para conducir y debe portarse vigente', 'No es obligatorio', 'Solo se usa en carretera'],
            correcta: 1
        },
        {
            texto: 'En zona escolar, el conductor debe:',
            opciones: ['Acelerar', 'Reducir velocidad y extremar precaución', 'Tocar bocina', 'No hay reglas especiales'],
            correcta: 1
        },
        {
            texto: '¿Qué indica una señal con una "E" blanca sobre fondo azul?',
            opciones: ['Prohibido estacionar', 'Estacionamiento permitido', 'Salida de emergencia', 'Vía exclusiva'],
            correcta: 1
        }
    ];

    var TOTAL_PREGUNTAS = PREGUNTAS.length;
    var MINIMO_APROBADO = 17;

    // Referencias al DOM
    var overlay = document.getElementById('examen-modal-overlay');
    var progresoTexto = document.getElementById('examen-progreso-texto');
    var progresoFill = document.getElementById('examen-progreso-fill');
    var pantallaPregunta = document.getElementById('examen-pantalla-pregunta');
    var pantallaResultado = document.getElementById('examen-pantalla-resultado');
    var preguntaTexto = document.getElementById('examen-pregunta-texto');
    var opcionesContainer = document.getElementById('examen-opciones');
    var btnSiguiente = document.getElementById('examen-btn-siguiente');
    var resultadoTitulo = document.getElementById('examen-resultado-titulo');
    var resultadoPuntaje = document.getElementById('examen-resultado-puntaje');
    var btnReintentar = document.getElementById('examen-btn-reintentar');
    var btnCerrar = document.getElementById('examen-btn-cerrar');

    var indiceActual = 0;
    var respuestaSeleccionada = null;
    var respuestasUsuario = []; // índices elegidos (0-3) por pregunta
    var correctas = 0;

    /**
     * Abre el modal y reinicia el examen.
     */
    function abrirModal() {
        if (!overlay) return;
        indiceActual = 0;
        respuestasUsuario = [];
        respuestaSeleccionada = null;
        overlay.classList.add('examen-modal--abierto');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        pantallaResultado.classList.add('hidden');
        pantallaPregunta.classList.remove('hidden');
        pantallaResultado.classList.remove('examen-resultado--aprobado', 'examen-resultado--reprobado');
        renderizarPregunta();
        actualizarProgreso();
    }

    /**
     * Cierra el modal.
     */
    function cerrarModal() {
        if (!overlay) return;
        overlay.classList.remove('examen-modal--abierto');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    /**
     * Actualiza la barra y el texto de progreso (1/20, 2/20, ...).
     */
    function actualizarProgreso() {
        var porcentaje = ((indiceActual + 1) / TOTAL_PREGUNTAS) * 100;
        if (progresoTexto) progresoTexto.textContent = (indiceActual + 1) + ' / ' + TOTAL_PREGUNTAS;
        if (progresoFill) progresoFill.style.width = porcentaje + '%';
    }

    /**
     * Renderiza la pregunta actual y sus opciones.
     */
    function renderizarPregunta() {
        var p = PREGUNTAS[indiceActual];
        if (!p) return;

        preguntaTexto.textContent = p.texto;
        opcionesContainer.innerHTML = '';
        respuestaSeleccionada = null;
        btnSiguiente.disabled = true;
        btnSiguiente.textContent = indiceActual === TOTAL_PREGUNTAS - 1 ? 'Valida tus respuestas' : 'Siguiente';

        p.opciones.forEach(function (opcion, i) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'examen-opcion';
            btn.setAttribute('role', 'radio');
            btn.setAttribute('aria-checked', 'false');
            btn.setAttribute('data-indice', i);
            btn.textContent = opcion;
            btn.addEventListener('click', function () {
                seleccionarOpcion(i);
            });
            opcionesContainer.appendChild(btn);
        });

        // Pequeña animación de entrada
        pantallaPregunta.classList.remove('examen-pregunta--entrando');
        void pantallaPregunta.offsetWidth;
        pantallaPregunta.classList.add('examen-pregunta--entrando');
    }

    /**
     * Marca la opción elegida y habilita "Siguiente".
     */
    function seleccionarOpcion(indice) {
        respuestaSeleccionada = indice;
        var botones = opcionesContainer.querySelectorAll('.examen-opcion');
        botones.forEach(function (b, i) {
            b.classList.toggle('examen-opcion--seleccionada', i === indice);
            b.setAttribute('aria-checked', i === indice ? 'true' : 'false');
        });
        btnSiguiente.disabled = false;
    }

    /**
     * Al hacer clic en "Siguiente": guarda la respuesta, pasa a la siguiente o muestra resultado.
     */
    function onSiguiente() {
        if (respuestaSeleccionada === null) return;

        respuestasUsuario[indiceActual] = respuestaSeleccionada;
        if (respuestaSeleccionada === PREGUNTAS[indiceActual].correcta) {
            correctas++;
        }

        indiceActual++;

        if (indiceActual >= TOTAL_PREGUNTAS) {
            mostrarResultado();
        } else {
            renderizarPregunta();
            actualizarProgreso();
        }
    }

    /**
     * Cuenta aciertos y muestra pantalla de resultado (aprobado o no).
     */
    function mostrarResultado() {
        pantallaPregunta.classList.add('hidden');
        pantallaResultado.classList.remove('hidden');

        if (correctas >= MINIMO_APROBADO) {
            pantallaResultado.classList.add('examen-resultado--aprobado');
            resultadoTitulo.textContent = 'APROBASTE EL EXAMEN';
        } else {
            pantallaResultado.classList.add('examen-resultado--reprobado');
            resultadoTitulo.textContent = 'NO APROBASTE, INTÉNTALO DE NUEVO';
        }
        resultadoPuntaje.textContent = 'Resultado: ' + correctas + ' / ' + TOTAL_PREGUNTAS;
    }

    /**
     * Reinicia el examen desde la primera pregunta (sin cerrar el popup).
     */
    function reintentar() {
        indiceActual = 0;
        respuestasUsuario = [];
        correctas = 0;
        respuestaSeleccionada = null;
        pantallaResultado.classList.add('hidden');
        pantallaResultado.classList.remove('examen-resultado--aprobado', 'examen-resultado--reprobado');
        pantallaPregunta.classList.remove('hidden');
        renderizarPregunta();
        actualizarProgreso();
    }

    // Eventos
    var btnIniciar = document.getElementById('btn-iniciar-examen');
    if (btnIniciar) {
        btnIniciar.addEventListener('click', abrirModal);
    }
    if (btnSiguiente) {
        btnSiguiente.addEventListener('click', onSiguiente);
    }
    if (btnReintentar) {
        btnReintentar.addEventListener('click', reintentar);
    }
    if (btnCerrar) {
        btnCerrar.addEventListener('click', cerrarModal);
    }
    if (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) cerrarModal();
        });
    }
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay && overlay.classList.contains('examen-modal--abierto')) {
            cerrarModal();
        }
    });
})();
