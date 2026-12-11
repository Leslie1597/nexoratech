/* =========================================================
   NEXORATECH - INTERACCIONES DE LA PÁGINA
   Archivo: script.js
========================================================= */


/* =========================================================
   1. ENCABEZADO QUE CAMBIA AL HACER SCROLL
   Cuando la persona baja más de 40px, el encabezado recibe
   la clase "encabezado-scroll" y CSS le cambia el estilo.
========================================================= */

const encabezado = document.querySelector(".encabezado");

function revisarScrollEncabezado() {
    if (window.scrollY > 40) {
        encabezado.classList.add("encabezado-scroll");
    } else {
        encabezado.classList.remove("encabezado-scroll");
    }
}

window.addEventListener("scroll", revisarScrollEncabezado, { passive: true });
revisarScrollEncabezado();


/* =========================================================
   2. MENÚ PARA CELULAR
   Ahora está en tienda.js (sección 0), que se carga en las
   3 páginas. Así no se activa dos veces.
========================================================= */


/* =========================================================
   3. RESALTAR EN EL MENÚ LA SECCIÓN QUE SE ESTÁ VIENDO
   IntersectionObserver avisa qué sección está en el centro
   de la pantalla y se marca su enlace con la clase "activo".
========================================================= */

const enlacesMenu = document.querySelectorAll(".menu a");
const seccionesMenu = document.querySelectorAll("main section[id]");

const observadorSecciones = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) {
            return;
        }

        const idSeccion = entrada.target.id;

        enlacesMenu.forEach(function (enlace) {
            const coincide = enlace.getAttribute("href") === "#" + idSeccion;
            enlace.classList.toggle("activo", coincide);
        });
    });
}, {
    // Solo cuenta la franja central de la pantalla
    rootMargin: "-45% 0px -50% 0px"
});

seccionesMenu.forEach(function (seccion) {
    observadorSecciones.observe(seccion);
});


/* =========================================================
   4. ANIMACIÓN DE APARICIÓN AL DESPLAZARSE
   Los elementos empiezan ocultos (clase "revelar") y
   aparecen cuando entran en la pantalla (clase "visible").
========================================================= */

const elementosAnimados = document.querySelectorAll(
    ".encabezado-seccion, .nosotros-imagen, .bloque-informativo, " +
    ".tarjeta-valores, .tarjeta-servicio, .galeria-elemento, " +
    ".beneficio-bloque, .tarjeta-testimonio, .contacto-informacion, " +
    ".formulario-contacto"
);

// Si la persona pidió "reducir movimiento" en su equipo, no animamos
const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducirMovimiento) {
    elementosAnimados.forEach(function (elemento) {
        elemento.classList.add("revelar");

        // Las tarjetas que están juntas aparecen una tras otra
        const hermanos = Array.from(elemento.parentElement.children);
        const posicion = hermanos.indexOf(elemento);
        elemento.style.transitionDelay = (posicion % 3) * 0.12 + "s";
    });

    const observadorAparicion = new IntersectionObserver(function (entradas, observador) {
        entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) {
                return;
            }

            const elemento = entrada.target;
            elemento.classList.add("visible");

            // Cuando termina la animación quitamos las clases para que
            // los efectos hover de las tarjetas funcionen como antes
            elemento.addEventListener("transitionend", function terminar(evento) {
                if (evento.target !== elemento) {
                    return;
                }

                elemento.classList.remove("revelar", "visible");
                elemento.style.transitionDelay = "";
                elemento.removeEventListener("transitionend", terminar);
            });

            observador.unobserve(elemento);
        });
    }, {
        threshold: 0.15
    });

    elementosAnimados.forEach(function (elemento) {
        observadorAparicion.observe(elemento);
    });
}


/* =========================================================
   5. VALIDACIÓN DE FORMULARIOS
   Las funciones de esta sección sirven para cualquier
   formulario: el de contacto (aquí abajo) y el de la
   compra (en tienda.js).
========================================================= */

// Prepara los campos de un formulario: crea el espacio del
// mensaje de error y revisa cada campo al salir de él
function prepararCampos(formularioActual) {
    const camposFormulario = formularioActual.querySelectorAll(
        "input:not([type='radio']), textarea"
    );

    camposFormulario.forEach(function (campo) {
        const error = document.createElement("small");
        error.className = "error-campo";
        error.id = "error-" + campo.id;
        campo.setAttribute("aria-describedby", error.id);
        campo.insertAdjacentElement("afterend", error);

        // Al salir del campo se revisa
        campo.addEventListener("blur", function () {
            validarCampo(campo);
        });

        // Si ya tenía error, se vuelve a revisar mientras escribe
        campo.addEventListener("input", function () {
            if (campo.classList.contains("campo-invalido")) {
                validarCampo(campo);
            }
        });
    });

    return camposFormulario;
}

// Devuelve el texto del error, o un texto vacío si el campo está bien
function obtenerError(campo) {
    const valor = campo.value.trim();

    if (valor === "") {
        return "Este campo es obligatorio.";
    }

    if (campo.validity.typeMismatch) {
        return "Escribe un correo válido, por ejemplo nombre@correo.com.";
    }

    if (campo.validity.patternMismatch) {
        return "Usa solo números, espacios y los signos + ( ) -.";
    }

    if (campo.minLength > 0 && valor.length < campo.minLength) {
        return "Escribe al menos " + campo.minLength + " caracteres.";
    }

    return "";
}

function validarCampo(campo) {
    const textoError = obtenerError(campo);
    const error = document.getElementById("error-" + campo.id);

    error.textContent = textoError;
    campo.classList.toggle("campo-invalido", textoError !== "");
    campo.classList.toggle("campo-valido", textoError === "");
    campo.setAttribute("aria-invalid", textoError !== "");

    return textoError === "";
}

// Revisa todos los campos y devuelve true solo si todos están bien
function validarFormulario(camposFormulario) {
    let todoCorrecto = true;

    camposFormulario.forEach(function (campo) {
        if (!validarCampo(campo)) {
            todoCorrecto = false;
        }
    });

    return todoCorrecto;
}

function limpiarEstados(camposFormulario) {
    camposFormulario.forEach(function (campo) {
        campo.classList.remove("campo-valido");
        campo.removeAttribute("aria-invalid");
    });
}

// Formulario de contacto (solo existe en index.html)
const formulario = document.querySelector(".formulario-contacto");

if (formulario) {
    const campos = prepararCampos(formulario);
    const mensajeFormulario = formulario.querySelector(".mensaje-formulario");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!validarFormulario(campos)) {
            mensajeFormulario.textContent = "Revisa los campos marcados en rojo.";
            mensajeFormulario.className = "mensaje-formulario mensaje-error";
            formulario.querySelector(".campo-invalido").focus();
            return;
        }

        const nombre = formulario.nombre.value.trim().split(" ")[0];

        mensajeFormulario.textContent =
            "¡Gracias, " + nombre + "! Recibimos tu mensaje y te responderemos pronto.";
        mensajeFormulario.className = "mensaje-formulario mensaje-exito";

        formulario.reset();
        limpiarEstados(campos);
    });
}


/* =========================================================
   6. VISOR DE IMÁGENES DE LA GALERÍA
   Al hacer clic en una imagen se abre en grande dentro
   de un <dialog>. Se puede pasar con las flechas.
   El enlace "Ver producto" lleva a la página del producto.
========================================================= */

const visor = document.querySelector(".visor");

// El visor solo existe en index.html
if (visor) {
    const elementosGaleria = document.querySelectorAll(".galeria-elemento");
    const visorImagen = visor.querySelector(".visor-imagen");
    const visorTexto = visor.querySelector(".visor-texto");
    let imagenActual = 0;

    function mostrarImagen(indice) {
        // Si pasa de la última vuelve a la primera, y al revés
        imagenActual = (indice + elementosGaleria.length) % elementosGaleria.length;

        const elemento = elementosGaleria[imagenActual];
        const imagen = elemento.querySelector("img");

        visorImagen.src = imagen.src;
        visorImagen.alt = imagen.alt;
        visorTexto.textContent = elemento.querySelector("figcaption span").textContent;
    }

    function abrirVisor(indice) {
        mostrarImagen(indice);
        visor.showModal();
        document.body.style.overflow = "hidden";
    }

    elementosGaleria.forEach(function (elemento, indice) {
        // Permite abrir la imagen también con el teclado
        elemento.setAttribute("tabindex", "0");
        elemento.setAttribute("role", "button");
        elemento.setAttribute(
            "aria-label",
            "Ampliar imagen: " + elemento.querySelector("figcaption span").textContent
        );

        elemento.addEventListener("click", function (evento) {
            // Si tocó el enlace "Ver producto", no abrimos el visor
            if (evento.target.closest("a")) {
                return;
            }

            abrirVisor(indice);
        });

        elemento.addEventListener("keydown", function (evento) {
            // Solo si el foco está en la tarjeta, no en su enlace
            if (evento.target !== elemento) {
                return;
            }

            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                abrirVisor(indice);
            }
        });
    });

    visor.querySelector(".visor-anterior").addEventListener("click", function () {
        mostrarImagen(imagenActual - 1);
    });

    visor.querySelector(".visor-siguiente").addEventListener("click", function () {
        mostrarImagen(imagenActual + 1);
    });

    visor.querySelector(".visor-cerrar").addEventListener("click", function () {
        visor.close();
    });

    // Un clic en el fondo oscuro (fuera de la imagen) cierra el visor
    visor.addEventListener("click", function (evento) {
        if (evento.target === visor) {
            visor.close();
        }
    });

    visor.addEventListener("keydown", function (evento) {
        if (evento.key === "ArrowLeft") {
            mostrarImagen(imagenActual - 1);
        }

        if (evento.key === "ArrowRight") {
            mostrarImagen(imagenActual + 1);
        }
    });

    // Al cerrar el visor (botón, fondo o Escape) la página vuelve a moverse
    visor.addEventListener("close", function () {
        document.body.style.overflow = "";
        elementosGaleria[imagenActual].focus();
    });
}


/* =========================================================
   7. BOTÓN PARA VOLVER ARRIBA
   Aparece cuando la persona ya bajó más de 600px.
========================================================= */

const botonArriba = document.querySelector(".boton-arriba");

function revisarBotonArriba() {
    botonArriba.classList.toggle("mostrar", window.scrollY > 600);
}

window.addEventListener("scroll", revisarBotonArriba, { passive: true });
revisarBotonArriba();


/* =========================================================
   8. FRANJA DE CATEGORÍAS SIN CORTES
   Se duplican las categorías para que la animación, al
   llegar a la mitad, vuelva a empezar sin que se note.
========================================================= */

const pistaFranja = document.querySelector(".franja-pista");

// La franja solo existe en index.html
if (pistaFranja) {
    Array.from(pistaFranja.children).forEach(function (categoria) {
        const copia = categoria.cloneNode(true);

        // La copia es solo visual: los lectores de pantalla la ignoran
        copia.setAttribute("aria-hidden", "true");
        pistaFranja.appendChild(copia);
    });
}
