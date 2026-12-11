/* =========================================================
   NEXORATECH - TIENDA Y CARRITO DE COMPRAS
   Archivo: tienda.js
   Se usa en index.html, producto.html y carrito.html.

   IMPORTANTE: es una tienda de demostración. Los precios
   son de ejemplo y no se realizan pagos reales.
========================================================= */


/* =========================================================
   0. MENÚ PARA CELULAR (BOTÓN HAMBURGUESA)
   Está aquí porque tienda.js se carga en las 3 páginas
   (index, producto y carrito). Así el menú funciona en todas,
   aunque script.js sea una versión antigua.
========================================================= */

function activarMenuCelular() {
    const botonOriginal = document.querySelector(".boton-menu");
    const navegacion = document.querySelector(".navegacion");

    if (!botonOriginal || !navegacion) {
        return;
    }

    // Si una versión anterior de script.js ya le puso un evento al
    // botón, un solo toque abriría y cerraría el menú a la vez (y
    // parecería que no hace nada). cloneNode crea una copia del botón
    // SIN eventos, y con ella reemplazamos al original.
    const botonMenu = botonOriginal.cloneNode(true);
    botonOriginal.replaceWith(botonMenu);

    function abrirOCerrar(abrir) {
        navegacion.classList.toggle("abierto", abrir);
        botonMenu.classList.toggle("activo", abrir);
        botonMenu.setAttribute("aria-expanded", abrir);
        botonMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    }

    botonMenu.addEventListener("click", function () {
        abrirOCerrar(!navegacion.classList.contains("abierto"));
    });

    // Al tocar una opción, el menú se cierra solo
    navegacion.addEventListener("click", function (evento) {
        if (evento.target.closest("a")) {
            abrirOCerrar(false);
        }
    });

    // La tecla Escape también lo cierra
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && navegacion.classList.contains("abierto")) {
            abrirOCerrar(false);
            botonMenu.focus();
        }
    });
}

activarMenuCelular();


/* =========================================================
   1. CATÁLOGO DE PRODUCTOS Y SERVICIOS
   Cada elemento es un objeto con sus datos. El "id" es el
   que va en el enlace: producto.html?id=audifonos
========================================================= */

const catalogo = [
    {
        id: "audifonos",
        tipo: "producto",
        nombre: "Audífonos inalámbricos Pro",
        categoria: "Audio inteligente",
        precio: 349,
        imagen: "image/galeria2.jpg",
        descripcion: "Audífonos con cancelación de ruido y estuche de carga, ideales para estudiar, trabajar o escuchar música sin cables.",
        caracteristicas: [
            "Cancelación activa de ruido",
            "Hasta 24 horas de batería con el estuche",
            "Conexión Bluetooth 5.3",
            "Resistentes al sudor"
        ]
    },
    {
        id: "laptop",
        tipo: "producto",
        nombre: "Laptop Ultra 14\"",
        categoria: "Equipos de alto rendimiento",
        precio: 3899,
        imagen: "image/galeria6.jpg",
        descripcion: "Laptop ligera y potente para programación, diseño y multitarea. Lista para usar: te la entregamos configurada.",
        caracteristicas: [
            "Procesador de alto rendimiento",
            "16 GB de RAM y 512 GB SSD",
            "Pantalla de 14 pulgadas Full HD",
            "Configuración inicial incluida"
        ]
    },
    {
        id: "celular",
        tipo: "producto",
        nombre: "Smartphone Vision X",
        categoria: "Dispositivos inteligentes",
        precio: 1899,
        imagen: "image/galeria3.jpg",
        descripcion: "Celular con pantalla brillante, cámara triple y batería para todo el día. Te ayudamos a pasar tus datos del equipo anterior.",
        caracteristicas: [
            "Pantalla AMOLED de 6.5 pulgadas",
            "Cámara triple de 50 MP",
            "256 GB de almacenamiento",
            "Carga rápida"
        ]
    },
    {
        id: "gafas-vr",
        tipo: "producto",
        nombre: "Gafas de realidad virtual Immersa",
        categoria: "Realidad virtual",
        precio: 1499,
        imagen: "image/galeria5.jpg",
        descripcion: "Gafas de realidad virtual para juegos, recorridos y experiencias educativas en 360 grados.",
        caracteristicas: [
            "Visión envolvente de alta resolución",
            "Controles inalámbricos incluidos",
            "No necesitan computador",
            "Ajuste cómodo para uso prolongado"
        ]
    },
    {
        id: "parlante",
        tipo: "producto",
        nombre: "Parlante inteligente Home",
        categoria: "Hogar conectado",
        precio: 299,
        imagen: "image/galeria4.jpg",
        descripcion: "Parlante con asistente de voz para escuchar música, poner alarmas y controlar las luces de tu casa.",
        caracteristicas: [
            "Control por voz",
            "Sonido de 360 grados",
            "Conexión Wi-Fi y Bluetooth",
            "Compatible con focos y enchufes inteligentes"
        ]
    },
    {
        id: "reloj",
        tipo: "producto",
        nombre: "Reloj inteligente Active",
        categoria: "Accesorios tecnológicos",
        precio: 799,
        imagen: "image/galeria1.jpg",
        descripcion: "Reloj resistente al agua que mide tu actividad, ritmo cardiaco y sueño, y te muestra las notificaciones del celular.",
        caracteristicas: [
            "Resistente al agua",
            "Monitor de ritmo cardiaco y sueño",
            "Hasta 7 días de batería",
            "Notificaciones del celular"
        ]
    },
    {
        id: "asesoria",
        tipo: "servicio",
        nombre: "Asesoría tecnológica",
        categoria: "Asesoría",
        precio: 80,
        unidad: "por sesión",
        modalidades: ["remota", "local"],
        imagen: "image/servicio1.jpg",
        descripcion: "Una sesión personalizada para ayudarte a elegir computadores, accesorios y dispositivos según tus necesidades y presupuesto.",
        caracteristicas: [
            "Sesión de 60 minutos",
            "Presencial o por videollamada",
            "Comparación de opciones y precios",
            "Recomendación por escrito"
        ]
    },
    {
        id: "instalacion",
        tipo: "servicio",
        nombre: "Instalación y configuración",
        categoria: "Configuración",
        precio: 120,
        unidad: "por equipo",
        modalidades: ["domicilio", "local"],
        imagen: "image/servicio2.jpg",
        descripcion: "Configuramos tu computador, dispositivos inteligentes, red doméstica o accesorios para que funcionen correctamente desde el primer día.",
        caracteristicas: [
            "Instalación de programas esenciales",
            "Configuración de red Wi-Fi",
            "Pase de datos y cuentas",
            "Explicación de uso al terminar"
        ]
    },
    {
        id: "soporte",
        tipo: "servicio",
        nombre: "Soporte y mantenimiento",
        categoria: "Soporte",
        precio: 150,
        unidad: "por equipo",
        modalidades: ["domicilio", "local", "remota"],
        imagen: "image/servicio3.jpg",
        descripcion: "Revisamos el rendimiento de tu equipo, hacemos mantenimiento preventivo y solucionamos problemas frecuentes.",
        caracteristicas: [
            "Diagnóstico completo",
            "Limpieza interna y externa",
            "Optimización del sistema",
            "Garantía de 30 días en el servicio"
        ]
    }
];

// Busca un producto o servicio por su id
function buscarItem(id) {
    return catalogo.find(function (item) {
        return item.id === id;
    });
}

// Convierte 3899 en "S/ 3,899.00"
function formatearPrecio(monto) {
    return "S/ " + monto.toLocaleString("es-PE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}


/* =========================================================
   2. EL CARRITO GUARDADO EN localStorage
   localStorage guarda datos en el navegador, aunque se
   cambie de página o se cierre la pestaña. Solo guarda
   texto, por eso usamos JSON.stringify y JSON.parse.
   El carrito es una lista así: [{ id: "reloj", cantidad: 2 }]
========================================================= */

const CLAVE_CARRITO = "carritoNexoraTech";
const CANTIDAD_MAXIMA = 10;

function leerCarrito() {
    try {
        const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];

        // Descarta lo que ya no exista en el catálogo
        return guardado.filter(function (linea) {
            return buscarItem(linea.id);
        });
    } catch (error) {
        return [];
    }
}

function guardarCarrito(carrito) {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    actualizarContador();
}

function agregarAlCarrito(id, cantidad) {
    const carrito = leerCarrito();
    const linea = carrito.find(function (l) {
        return l.id === id;
    });

    if (linea) {
        linea.cantidad = Math.min(linea.cantidad + cantidad, CANTIDAD_MAXIMA);
    } else {
        carrito.push({ id: id, cantidad: cantidad });
    }

    guardarCarrito(carrito);
}

function cambiarCantidad(id, cambio) {
    const carrito = leerCarrito();
    const linea = carrito.find(function (l) {
        return l.id === id;
    });

    if (!linea) {
        return;
    }

    linea.cantidad = linea.cantidad + cambio;

    // Entre 1 y 10 unidades
    linea.cantidad = Math.max(1, Math.min(linea.cantidad, CANTIDAD_MAXIMA));
    guardarCarrito(carrito);
}

function quitarDelCarrito(id) {
    const carrito = leerCarrito().filter(function (l) {
        return l.id !== id;
    });

    guardarCarrito(carrito);
}

function vaciarCarrito() {
    guardarCarrito([]);
}

// Distritos de la provincia de Barranca (datos de ejemplo):
// costo  = envío de productos a domicilio
// dias   = días hábiles que tarda el envío
// visita = costo de la visita técnica de un servicio a domicilio
const DISTRITOS = {
    "Barranca": { costo: 8, dias: 1, visita: 10 },
    "Supe Puerto": { costo: 12, dias: 2, visita: 15 },
    "Supe": { costo: 12, dias: 2, visita: 15 },
    "Pativilca": { costo: 15, dias: 2, visita: 18 },
    "Paramonga": { costo: 18, dias: 3, visita: 20 }
};

const ENVIO_GRATIS_DESDE = 500;

function esServicio(linea) {
    return buscarItem(linea.id).tipo === "servicio";
}

// Suma subtotal, envío, visitas técnicas y total.
// "opciones" trae lo que eligió la persona en el paso 2:
//   { entrega: "domicilio" o "tienda",
//     distrito: "Supe",
//     modalidades: { instalacion: "domicilio", asesoria: "remota" } }
// En el paso 1 todavía no eligió nada, y llega null.
function calcularTotales(carrito, opciones) {
    let subtotal = 0;
    let subtotalProductos = 0;
    let tieneProductos = false;
    let tieneServicios = false;

    carrito.forEach(function (linea) {
        const item = buscarItem(linea.id);
        const importe = item.precio * linea.cantidad;
        subtotal = subtotal + importe;

        if (item.tipo === "producto") {
            tieneProductos = true;
            subtotalProductos = subtotalProductos + importe;
        } else {
            tieneServicios = true;
        }
    });

    const distrito = opciones ? opciones.distrito : "";

    // Envío: solo productos que van a domicilio
    let envio = 0;
    let envioPendiente = false;

    if (tieneProductos && (!opciones || opciones.entrega === "domicilio")) {
        if (distrito === "") {
            envioPendiente = true;
        } else if (subtotalProductos < ENVIO_GRATIS_DESDE) {
            envio = DISTRITOS[distrito].costo;
        }
    }

    // Visitas técnicas: un cobro por cada servicio a domicilio
    let visitas = 0;
    let visitasPendiente = false;

    if (opciones) {
        carrito.filter(esServicio).forEach(function (linea) {
            if (opciones.modalidades[linea.id] === "domicilio") {
                if (distrito === "") {
                    visitasPendiente = true;
                } else {
                    visitas = visitas + DISTRITOS[distrito].visita;
                }
            }
        });
    }

    return {
        subtotal: subtotal,
        tieneProductos: tieneProductos,
        tieneServicios: tieneServicios,
        envio: envio,
        envioPendiente: envioPendiente,
        visitas: visitas,
        visitasPendiente: visitasPendiente,
        total: subtotal + envio + visitas
    };
}


/* =========================================================
   2.1 FECHAS DE ENTREGA Y AGENDA DE SERVICIOS
   La empresa trabaja de lunes a sábado (los domingos no
   cuentan). Los pedidos hechos desde las 6:00 p. m. empiezan
   a contar desde el día siguiente.
========================================================= */

const HORA_DE_CORTE = 18;
const DIAS_RECOJO_TIENDA = 1;

// Formas de atender un servicio
const MODALIDADES = {
    remota: { nombre: "Videollamada", detalle: "Te enviamos el enlace a tu correo" },
    local: { nombre: "En nuestro local", detalle: "Av. Tecnología 245, Barranca" },
    domicilio: { nombre: "Visita a domicilio", detalle: "Un técnico va a tu dirección" }
};

// Técnicos de ejemplo
const TECNICOS = ["Carlos Mendoza", "Lucía Ramos", "Jorge Salazar"];

// Horarios de atención para los servicios
const FRANJAS = [
    "9:00 a. m. - 12:00 p. m.",
    "2:00 p. m. - 5:00 p. m.",
    "5:00 p. m. - 8:00 p. m."
];

// Feriados en los que no se trabaja (mes-día). Navidad y Año Nuevo.
const FERIADOS = ["12-25", "01-01"];

function esFeriado(fecha) {
    const mesDia = String(fecha.getMonth() + 1).padStart(2, "0") + "-" +
        String(fecha.getDate()).padStart(2, "0");

    return FERIADOS.includes(mesDia);
}

// Suma días hábiles a una fecha, saltando domingos y feriados.
// getDay() devuelve 0 para domingo, 1 lunes ... 6 sábado.
function sumarDiasHabiles(fecha, dias) {
    const resultado = new Date(fecha);
    let contados = 0;

    while (contados < dias) {
        resultado.setDate(resultado.getDate() + 1);

        if (resultado.getDay() !== 0 && !esFeriado(resultado)) {
            contados++;
        }
    }

    return resultado;
}

// "jueves, 17 de diciembre"
function fechaLarga(fecha) {
    return fecha.toLocaleDateString("es-PE", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });
}

// Fecha probable de entrega de los productos
function calcularFechaEntrega(tipoEntrega, distrito) {
    let dias = DIAS_RECOJO_TIENDA;

    if (tipoEntrega === "domicilio") {
        if (distrito === "") {
            return null;
        }

        dias = DISTRITOS[distrito].dias;
    }

    const ahora = new Date();

    if (ahora.getHours() >= HORA_DE_CORTE) {
        dias++;
    }

    return sumarDiasHabiles(ahora, dias);
}

// Los sábados solo se atiende en la mañana
function franjasDelDia(fecha) {
    return fecha.getDay() === 6 ? FRANJAS.slice(0, 1) : FRANJAS;
}

// Simula la agenda de los técnicos: algunos horarios ya están
// tomados. La regla es inventada, solo para la demostración.
function horarioOcupado(fecha, indiceFranja) {
    return (fecha.getDate() + indiceFranja) % 4 === 0;
}

// Próximos días hábiles en los que se puede agendar un servicio
function diasDisponibles(cantidad) {
    const dias = [];
    let fecha = new Date();

    while (dias.length < cantidad) {
        fecha = sumarDiasHabiles(fecha, 1);
        dias.push(new Date(fecha));
    }

    return dias;
}

// Convierte una fecha en texto "2026-12-14" y al revés
function fechaATexto(fecha) {
    return fecha.getFullYear() + "-" +
        String(fecha.getMonth() + 1).padStart(2, "0") + "-" +
        String(fecha.getDate()).padStart(2, "0");
}

function textoAFecha(texto) {
    const partes = texto.split("-");
    return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
}


/* =========================================================
   3. CONTADOR DEL CARRITO EN EL ENCABEZADO
   El numerito que aparece sobre el ícono del carrito.
========================================================= */

function actualizarContador() {
    const unidades = leerCarrito().reduce(function (suma, linea) {
        return suma + linea.cantidad;
    }, 0);

    document.querySelectorAll(".enlace-carrito").forEach(function (enlace) {
        const contador = enlace.querySelector(".contador-carrito");

        contador.textContent = unidades;
        contador.classList.toggle("vacio", unidades === 0);
        enlace.setAttribute("aria-label", "Ver carrito (" + unidades + " productos)");
    });
}

// Hace "saltar" el contador para que se note que algo se agregó
function animarContador() {
    document.querySelectorAll(".contador-carrito").forEach(function (contador) {
        contador.classList.remove("salto");
        void contador.offsetWidth; // reinicia la animación
        contador.classList.add("salto");
    });
}

actualizarContador();


/* =========================================================
   4. PÁGINA DE PRODUCTO (producto.html)
   Lee el id del enlace (?id=reloj), busca ese elemento en el
   catálogo y llena la página con sus datos.
========================================================= */

const detalleProducto = document.querySelector(".detalle-producto");

if (detalleProducto) {
    const parametros = new URLSearchParams(window.location.search);
    const item = buscarItem(parametros.get("id"));

    if (!item) {
        // Si el id no existe, mostramos el aviso de "no encontrado"
        detalleProducto.hidden = true;
        document.querySelector(".no-encontrado").hidden = false;
    } else {
        let cantidad = 1;

        // Recuerda si ya se agregó en esta visita, para que
        // "Comprar ahora" no lo agregue por segunda vez
        let yaAgregado = false;
        const textoCantidad = detalleProducto.querySelector(".cantidad-actual");
        const mensajeAgregado = detalleProducto.querySelector(".mensaje-agregado");

        // Llenamos la página con los datos del catálogo
        document.title = item.nombre + " | NexoraTech";
        document.querySelector(".migas-actual").textContent = item.nombre;

        const enlaceSeccion = document.querySelector(".migas-seccion");
        if (item.tipo === "servicio") {
            enlaceSeccion.textContent = "Servicios";
            enlaceSeccion.href = "index.html#servicios";
        }

        const foto = detalleProducto.querySelector(".detalle-foto");
        foto.src = item.imagen;
        foto.alt = item.nombre;

        detalleProducto.querySelector(".detalle-categoria").textContent = item.categoria;
        detalleProducto.querySelector(".detalle-nombre").textContent = item.nombre;
        detalleProducto.querySelector(".detalle-descripcion").textContent = item.descripcion;
        detalleProducto.querySelector(".detalle-precio").innerHTML =
            formatearPrecio(item.precio) +
            (item.unidad ? " <small>" + item.unidad + "</small>" : "");

        const lista = detalleProducto.querySelector(".detalle-caracteristicas");
        item.caracteristicas.forEach(function (texto) {
            const elemento = document.createElement("li");
            elemento.textContent = texto;
            lista.appendChild(elemento);
        });

        // Los servicios dicen "Contratar" en lugar de "Agregar"
        if (item.tipo === "servicio") {
            detalleProducto.querySelector(".boton-agregar").textContent = "Contratar servicio";

            // Un servicio no se "envía": mostramos cómo se atiende
            const formas = item.modalidades.map(function (modalidad) {
                return MODALIDADES[modalidad].nombre.toLowerCase();
            });

            detalleProducto.querySelector(".detalle-garantias").innerHTML =
                "<li>Atención: " + formas.join(", ") + "</li>" +
                "<li>Eliges día y horario al pagar</li>" +
                "<li>Garantía de 30 días</li>";
        }

        // Botones - y + de la cantidad
        detalleProducto.querySelector(".selector-cantidad").addEventListener("click", function (evento) {
            const boton = evento.target.closest("[data-accion]");

            if (!boton) {
                return;
            }

            if (boton.dataset.accion === "sumar" && cantidad < CANTIDAD_MAXIMA) {
                cantidad++;
            }

            if (boton.dataset.accion === "restar" && cantidad > 1) {
                cantidad--;
            }

            textoCantidad.textContent = cantidad;
        });

        detalleProducto.querySelector(".boton-agregar").addEventListener("click", function () {
            agregarAlCarrito(item.id, cantidad);
            yaAgregado = true;
            animarContador();
            mensajeAgregado.innerHTML =
                "✓ Agregado al carrito. <a href=\"carrito.html\">Ver carrito</a>";
        });

        // "Comprar ahora" lleva directo al carrito. Solo agrega
        // el producto si todavía no se agregó con el otro botón.
        detalleProducto.querySelector(".boton-comprar-ahora").addEventListener("click", function (evento) {
            evento.preventDefault();

            if (!yaAgregado) {
                agregarAlCarrito(item.id, cantidad);
            }

            window.location.href = "carrito.html";
        });

        mostrarRelacionados(item);
    }
}

// Muestra 3 productos o servicios del mismo tipo
function mostrarRelacionados(itemActual) {
    const contenedor = document.querySelector(".relacionados-contenedor");

    const relacionados = catalogo.filter(function (item) {
        return item.tipo === itemActual.tipo && item.id !== itemActual.id;
    }).slice(0, 3);

    contenedor.innerHTML = relacionados.map(function (item) {
        return `
            <a class="tarjeta-producto" href="producto.html?id=${item.id}">
                <img src="${item.imagen}" alt="${item.nombre}" width="800" height="600" loading="lazy">
                <div class="tarjeta-producto-info">
                    <span>${item.categoria}</span>
                    <h3>${item.nombre}</h3>
                    <p>${formatearPrecio(item.precio)}</p>
                </div>
            </a>
        `;
    }).join("");
}


/* =========================================================
   5. PÁGINA DEL CARRITO (carrito.html)
   Paso 1: carrito. Paso 2: datos y pago. Paso 3: confirmación.
   Los PRODUCTOS se entregan (envío o recojo en tienda).
   Los SERVICIOS se agendan (videollamada, local o visita).
   Esta sección no depende de script.js.
========================================================= */

const carritoLista = document.querySelector(".carrito-lista");

if (carritoLista) {
    const carritoVacio = document.querySelector(".carrito-vacio");
    const carritoContenido = document.querySelector(".carrito-contenido");
    const vistaCarrito = document.querySelector(".vista-carrito");
    const formularioCompra = document.querySelector(".formulario-compra");
    const botonContinuar = document.querySelector(".boton-continuar");
    const confirmacion = document.querySelector(".confirmacion-compra");
    const tituloPaso = document.querySelector(".titulo-paso");
    const pasos = document.querySelectorAll(".paso");
    const procesando = document.querySelector(".procesando");
    const mensajePago = document.querySelector(".mensaje-pago");
    const botonPagar = document.querySelector(".boton-pagar");
    const selectorDistrito = document.getElementById("compra-distrito");
    const bloqueProductos = document.querySelector(".bloque-productos");
    const bloqueServicios = document.querySelector(".bloque-servicios");
    const bloqueDireccion = document.querySelector(".bloque-direccion");
    const listaAgendas = document.querySelector(".lista-agendas");

    let pasoActual = 1;


    // ---------- 5.1 Mostrar el carrito (paso 1) ----------

    // ¿Qué hay en el carrito? Los textos cambian según eso:
    //   "compra"  -> solo productos
    //   "reserva" -> solo servicios (no se compra algo, se agenda una cita)
    //   "mixto"   -> productos y servicios
    function tipoDeCarrito(carrito) {
        const servicios = carrito.filter(esServicio).length;

        if (servicios === 0) {
            return "compra";
        }

        if (servicios === carrito.length) {
            return "reserva";
        }

        return "mixto";
    }

    const TEXTOS = {
        compra: {
            paso: "Pedido confirmado",
            titulo: "¡Gracias por tu compra",
            numero: "Tu número de pedido es",
            prefijo: "NX-",
            correo: "Te enviamos el comprobante de tu compra a",
            continuar: "Continuar con la compra",
            demo: "Esta es una compra de demostración: no se realizó ningún cobro."
        },
        reserva: {
            paso: "Reserva confirmada",
            titulo: "¡Reserva confirmada",
            numero: "Tu código de reserva es",
            prefijo: "RES-",
            correo: "Te enviamos la confirmación de tu cita a",
            continuar: "Continuar con la reserva",
            demo: "Esta es una reserva de demostración: no se realizó ningún cobro."
        },
        mixto: {
            paso: "Pedido y reserva confirmados",
            titulo: "¡Gracias por tu compra y tu reserva",
            numero: "Tu número de pedido es",
            prefijo: "NX-",
            correo: "Te enviamos el comprobante con todos los detalles a",
            continuar: "Continuar con la compra",
            demo: "Esta es una compra de demostración: no se realizó ningún cobro."
        }
    };

    let tipoActual = "compra";

    function marcarPaso(numero) {
        const titulos = ["Carrito de compras", "Datos y pago", TEXTOS[tipoActual].paso];

        tituloPaso.textContent = titulos[numero - 1];
        carritoContenido.dataset.paso = numero;

        pasos.forEach(function (paso, indice) {
            paso.classList.toggle("activo", indice === numero - 1);
            paso.classList.toggle("completo", indice < numero - 1);
        });
    }

    function mostrarCarrito() {
        const carrito = leerCarrito();

        if (carrito.length === 0) {
            carritoVacio.hidden = false;
            carritoContenido.hidden = true;
            return;
        }

        carritoVacio.hidden = true;
        carritoContenido.hidden = false;

        tipoActual = tipoDeCarrito(carrito);
        document.querySelector(".texto-continuar").textContent = TEXTOS[tipoActual].continuar;

        carritoLista.innerHTML = carrito.map(function (linea) {
            const item = buscarItem(linea.id);

            return `
                <article class="item-carrito" data-id="${item.id}">
                    <img src="${item.imagen}" alt="${item.nombre}" width="800" height="600">

                    <div class="item-info">
                        <span class="item-categoria">${item.tipo === "servicio" ? "Servicio" : item.categoria}</span>
                        <h3><a href="producto.html?id=${item.id}">${item.nombre}</a></h3>
                        <p class="item-precio">
                            ${formatearPrecio(item.precio)} ${item.unidad ? item.unidad : "c/u"}
                        </p>
                    </div>

                    <div class="selector-cantidad">
                        <button class="boton-cantidad" type="button" data-accion="restar"
                                aria-label="Quitar una unidad">−</button>
                        <span class="cantidad-actual">${linea.cantidad}</span>
                        <button class="boton-cantidad" type="button" data-accion="sumar"
                                aria-label="Agregar una unidad">+</button>
                    </div>

                    <p class="item-subtotal">${formatearPrecio(item.precio * linea.cantidad)}</p>

                    <button class="item-quitar" type="button" data-accion="quitar"
                            aria-label="Quitar ${item.nombre} del carrito">&times;</button>
                </article>
            `;
        }).join("");

        // Lista corta que se ve en el resumen durante el paso 2
        document.querySelector(".resumen-items").innerHTML = carrito.map(function (linea) {
            const item = buscarItem(linea.id);

            return `
                <li>
                    <span>${linea.cantidad} × ${item.nombre}</span>
                    <span>${formatearPrecio(item.precio * linea.cantidad)}</span>
                </li>
            `;
        }).join("");

        actualizarResumen();
    }

    // Delegación de eventos: un solo "escuchador" para los botones - + y X
    carritoLista.addEventListener("click", function (evento) {
        const boton = evento.target.closest("[data-accion]");

        if (!boton) {
            return;
        }

        const id = boton.closest(".item-carrito").dataset.id;

        if (boton.dataset.accion === "sumar") {
            cambiarCantidad(id, 1);
        }

        if (boton.dataset.accion === "restar") {
            cambiarCantidad(id, -1);
        }

        if (boton.dataset.accion === "quitar") {
            quitarDelCarrito(id);
        }

        mostrarCarrito();
    });


    // ---------- 5.2 Leer lo que eligió la persona ----------

    function valorMarcado(nombre) {
        const marcado = formularioCompra.querySelector("input[name='" + nombre + "']:checked");
        return marcado ? marcado.value : "";
    }

    // Junta las elecciones del paso 2 en un objeto. En el paso 1 da null.
    function leerOpciones() {
        if (pasoActual === 1) {
            return null;
        }

        const modalidades = {};

        leerCarrito().filter(esServicio).forEach(function (linea) {
            modalidades[linea.id] = valorMarcado("modalidad-" + linea.id);
        });

        return {
            entrega: valorMarcado("entrega"),
            distrito: selectorDistrito.value,
            modalidades: modalidades
        };
    }

    function metodoElegido() {
        return valorMarcado("pago");
    }


    // ---------- 5.3 Resumen con totales y fechas ----------

    function textoEnvio(totales, opciones) {
        if (opciones && opciones.entrega === "tienda") {
            return "Gratis";
        }

        if (totales.envioPendiente) {
            return opciones ? "Elige tu distrito" : "Se calcula en el paso 2";
        }

        return totales.envio === 0 ? "Gratis (desde S/ 500)" : formatearPrecio(totales.envio);
    }

    function textoFechaEntrega(opciones) {
        const fecha = calcularFechaEntrega(opciones.entrega, opciones.distrito);

        if (!fecha) {
            return "elige tu distrito para ver la fecha";
        }

        return opciones.entrega === "tienda"
            ? "listos para recoger desde el " + fechaLarga(fecha)
            : "llegan el " + fechaLarga(fecha);
    }

    // Texto de la cita de un servicio: "lunes, 14 de diciembre, 9:00 a. m. - 12:00 p. m."
    function textoCita(id) {
        const dia = document.getElementById("fecha-" + id);
        const franja = document.getElementById("franja-" + id);

        if (!dia || dia.value === "" || franja.value === "") {
            return "";
        }

        return fechaLarga(textoAFecha(dia.value)) + ", " + franja.value;
    }

    function actualizarResumen() {
        const carrito = leerCarrito();
        const opciones = leerOpciones();
        const totales = calcularTotales(carrito, opciones);

        document.querySelector(".resumen-subtotal").textContent = formatearPrecio(totales.subtotal);

        // Fila de envío: solo si hay productos
        const filaEnvio = document.querySelector(".fila-envio");
        filaEnvio.hidden = !totales.tieneProductos;
        document.querySelector(".resumen-envio-etiqueta").textContent =
            opciones && opciones.entrega === "tienda" ? "Recojo en tienda" :
            opciones && opciones.distrito !== "" ? "Envío a " + opciones.distrito : "Envío";
        document.querySelector(".resumen-envio").textContent = textoEnvio(totales, opciones);

        // Fila de visitas técnicas: solo si algún servicio es a domicilio
        const filaVisitas = document.querySelector(".fila-visitas");
        filaVisitas.hidden = totales.visitas === 0 && !totales.visitasPendiente;
        document.querySelector(".resumen-visitas").textContent =
            totales.visitasPendiente ? "Elige tu distrito" : formatearPrecio(totales.visitas);

        document.querySelector(".resumen-total").textContent = formatearPrecio(totales.total);
        document.querySelector(".monto-pagar").textContent = formatearPrecio(totales.total);
        document.querySelector(".monto-transferencia").textContent = formatearPrecio(totales.total);

        // Fechas probables (solo en el paso 2)
        const cajaFechas = document.querySelector(".resumen-fechas");
        cajaFechas.hidden = opciones === null;

        if (opciones === null) {
            return;
        }

        let lineas = "";

        if (totales.tieneProductos) {
            lineas += "<p><strong>Productos:</strong> " + textoFechaEntrega(opciones) + "</p>";
        }

        carrito.filter(esServicio).forEach(function (linea) {
            const item = buscarItem(linea.id);
            const modalidad = MODALIDADES[opciones.modalidades[linea.id]];

            lineas += "<p><strong>" + item.nombre + ":</strong> " +
                modalidad.nombre + ", " + (textoCita(linea.id) || "elige día y horario") + "</p>";
        });

        cajaFechas.innerHTML = lineas;
    }

    // Primero dibujamos el carrito, antes que cualquier otra cosa
    mostrarCarrito();


    // ---------- 5.4 Pasar al paso 2 y armar el formulario ----------

    // Llena la lista de distritos desde DISTRITOS
    Object.keys(DISTRITOS).forEach(function (distrito) {
        const opcion = document.createElement("option");
        opcion.value = distrito;
        opcion.textContent = distrito;
        selectorDistrito.appendChild(opcion);
    });

    // ---------- Calendario de cada servicio ----------
    // Cada servicio tiene su propio calendario. El día y el horario
    // elegidos se guardan en dos campos ocultos (fecha-id y franja-id).

    const NOMBRES_DIAS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];
    const mesesVisibles = {};  // qué mes está mostrando cada calendario
    let diasAgenda = [];       // días en los que se puede agendar ("2026-12-14")

    function franjasLibres(dia) {
        return franjasDelDia(dia).filter(function (franja, indice) {
            return !horarioOcupado(dia, indice);
        });
    }

    function primerDiaDelMes(fecha) {
        return new Date(fecha.getFullYear(), fecha.getMonth(), 1);
    }

    // Crea una tarjeta de agenda por cada servicio del carrito
    function armarAgendas() {
        const servicios = leerCarrito().filter(esServicio);
        diasAgenda = diasDisponibles(20).map(fechaATexto);

        listaAgendas.innerHTML = servicios.map(function (linea) {
            const item = buscarItem(linea.id);

            const opcionesModalidad = item.modalidades.map(function (clave, indice) {
                const modalidad = MODALIDADES[clave];
                const precio = clave === "domicilio"
                    ? "Visita técnica desde " + formatearPrecio(DISTRITOS["Barranca"].visita)
                    : "Sin costo adicional";

                return `
                    <label class="opcion-pago">
                        <input type="radio" name="modalidad-${item.id}" value="${clave}"
                               ${indice === 0 ? "checked" : ""}>
                        <span>
                            ${modalidad.nombre}
                            <small>${precio}</small>
                        </span>
                    </label>
                `;
            }).join("");

            return `
                <div class="agenda-servicio" data-servicio="${item.id}">
                    <h3>${item.nombre} <small>× ${linea.cantidad}</small></h3>

                    <div class="opciones-pago opciones-modalidad">${opcionesModalidad}</div>

                    <div class="agenda-cuerpo">
                        <div class="calendario"></div>

                        <div class="horarios">
                            <p class="horarios-titulo">Horario</p>
                            <div class="lista-franjas">
                                <p class="horarios-vacio">Primero elige un día en el calendario.</p>
                            </div>
                        </div>
                    </div>

                    <input type="hidden" id="fecha-${item.id}" data-validar="dia">
                    <input type="hidden" id="franja-${item.id}" data-validar="horario">
                </div>
            `;
        }).join("");

        servicios.forEach(function (linea) {
            mesesVisibles[linea.id] = primerDiaDelMes(textoAFecha(diasAgenda[0]));
            dibujarCalendario(linea.id);
        });
    }

    function dibujarCalendario(id) {
        const caja = listaAgendas.querySelector("[data-servicio='" + id + "'] .calendario");
        const mes = mesesVisibles[id];
        const anio = mes.getFullYear();
        const numeroMes = mes.getMonth();
        const elegido = document.getElementById("fecha-" + id).value;
        const hoy = fechaATexto(new Date());

        // Hasta qué meses se puede mover el calendario
        const primerMes = primerDiaDelMes(textoAFecha(diasAgenda[0]));
        const ultimoMes = primerDiaDelMes(textoAFecha(diasAgenda[diasAgenda.length - 1]));

        // Espacios vacíos antes del día 1 (la semana empieza el lunes)
        const espacios = (mes.getDay() + 6) % 7;
        const diasDelMes = new Date(anio, numeroMes + 1, 0).getDate();

        let celdas = "<span class=\"dia-vacio\"></span>".repeat(espacios);

        for (let numero = 1; numero <= diasDelMes; numero++) {
            const fecha = new Date(anio, numeroMes, numero);
            const texto = fechaATexto(fecha);
            const clases = ["dia"];
            let aviso = "No disponible";

            if (diasAgenda.includes(texto)) {
                if (franjasLibres(fecha).length > 0) {
                    clases.push("libre");
                    aviso = "Disponible";
                } else {
                    clases.push("sin-cupo");
                    aviso = "Sin cupos";
                }
            } else if (esFeriado(fecha)) {
                aviso = "Feriado";
            } else if (fecha.getDay() === 0) {
                aviso = "Domingo: no atendemos";
            }

            if (texto === hoy) {
                clases.push("hoy");
            }

            if (texto === elegido) {
                clases.push("elegido");
            }

            const libre = clases.includes("libre");

            celdas += `
                <button type="button" class="${clases.join(" ")}" data-fecha="${texto}"
                        title="${aviso}" aria-label="${fechaLarga(fecha)}: ${aviso}"
                        aria-pressed="${texto === elegido}" ${libre ? "" : "disabled"}>${numero}</button>
            `;
        }

        let nombreMes = mes.toLocaleDateString("es-PE", { month: "long", year: "numeric" });
        nombreMes = nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1);

        caja.innerHTML = `
            <div class="calendario-cabecera">
                <button type="button" class="calendario-flecha" data-mover="-1"
                        aria-label="Mes anterior" ${mes <= primerMes ? "disabled" : ""}>&#8249;</button>
                <strong>${nombreMes}</strong>
                <button type="button" class="calendario-flecha" data-mover="1"
                        aria-label="Mes siguiente" ${mes >= ultimoMes ? "disabled" : ""}>&#8250;</button>
            </div>

            <div class="calendario-semana">
                ${NOMBRES_DIAS.map(function (dia) { return "<span>" + dia + "</span>"; }).join("")}
            </div>

            <div class="calendario-dias">${celdas}</div>

            <div class="calendario-leyenda">
                <span><i class="punto punto-libre"></i> Disponible</span>
                <span><i class="punto punto-sin-cupo"></i> Sin cupos</span>
                <span><i class="punto punto-elegido"></i> Tu elección</span>
            </div>
        `;
    }

    // Botones con los horarios del día elegido
    function dibujarFranjas(id) {
        const caja = listaAgendas.querySelector("[data-servicio='" + id + "'] .lista-franjas");
        const fechaTexto = document.getElementById("fecha-" + id).value;
        const elegida = document.getElementById("franja-" + id).value;

        if (fechaTexto === "") {
            caja.innerHTML = "<p class=\"horarios-vacio\">Primero elige un día en el calendario.</p>";
            return;
        }

        const dia = textoAFecha(fechaTexto);

        caja.innerHTML = "<p class=\"horarios-dia\">" + fechaLarga(dia) + "</p>" +
            franjasDelDia(dia).map(function (franja, indice) {
                const ocupado = horarioOcupado(dia, indice);

                return `
                    <button type="button" class="franja ${franja === elegida ? "elegida" : ""}"
                            data-franja="${franja}" aria-pressed="${franja === elegida}"
                            ${ocupado ? "disabled" : ""}>
                        ${franja}
                        <small>${ocupado ? "Ocupado" : "Disponible"}</small>
                    </button>
                `;
            }).join("");
    }

    // Si el campo ya mostraba un error, se vuelve a revisar
    function revisarSiTeniaError(campo) {
        const error = document.getElementById("error-" + campo.id);

        if (error && error.textContent !== "") {
            validarCampoCompra(campo);
        }
    }

    // Un solo "escuchador" para flechas, días y horarios de todos los calendarios
    listaAgendas.addEventListener("click", function (evento) {
        const agenda = evento.target.closest(".agenda-servicio");

        if (!agenda) {
            return;
        }

        const id = agenda.dataset.servicio;
        const campoFecha = document.getElementById("fecha-" + id);
        const campoFranja = document.getElementById("franja-" + id);

        const flecha = evento.target.closest("[data-mover]");
        const dia = evento.target.closest(".dia.libre");
        const franja = evento.target.closest(".franja");

        if (flecha) {
            const mes = mesesVisibles[id];
            mesesVisibles[id] = new Date(mes.getFullYear(), mes.getMonth() + Number(flecha.dataset.mover), 1);
            dibujarCalendario(id);
            return;
        }

        if (dia) {
            campoFecha.value = dia.dataset.fecha;
            campoFranja.value = "";   // al cambiar de día se vuelve a elegir horario
            dibujarCalendario(id);
            dibujarFranjas(id);
            revisarSiTeniaError(campoFecha);
            actualizarResumen();
            return;
        }

        if (franja && !franja.disabled) {
            campoFranja.value = franja.dataset.franja;
            dibujarFranjas(id);
            revisarSiTeniaError(campoFranja);
            actualizarResumen();
        }
    });


    // Muestra u oculta partes del formulario según lo que se eligió
    function actualizarFormulario() {
        const carrito = leerCarrito();
        const opciones = leerOpciones();
        const totales = calcularTotales(carrito, opciones);

        const productosADomicilio = totales.tieneProductos && opciones.entrega === "domicilio";
        const serviciosADomicilio = Object.values(opciones.modalidades).includes("domicilio");

        bloqueProductos.hidden = !totales.tieneProductos;
        bloqueServicios.hidden = !totales.tieneServicios;
        bloqueDireccion.hidden = !productosADomicilio && !serviciosADomicilio;

        formularioCompra.querySelector("[data-entrega='tienda']").hidden =
            opciones.entrega !== "tienda";

        // Para qué pedimos la dirección
        let motivo = "Para enviar tus productos.";

        if (productosADomicilio && serviciosADomicilio) {
            motivo = "Para enviar tus productos y para la visita del técnico.";
        } else if (serviciosADomicilio) {
            motivo = "Para la visita del técnico.";
        }

        document.querySelector(".motivo-direccion").textContent = motivo;

        // Se muestra solo el panel del método de pago elegido
        formularioCompra.querySelectorAll(".panel-pago").forEach(function (panel) {
            panel.hidden = panel.dataset.panel !== metodoElegido();
        });

        actualizarResumen();
    }

    function irAlPaso(numero) {
        pasoActual = numero;
        vistaCarrito.hidden = numero !== 1;
        formularioCompra.hidden = numero !== 2;
        botonContinuar.hidden = numero !== 1;
        marcarPaso(numero);

        if (numero === 2) {
            armarAgendas();
            actualizarFormulario();
        } else {
            actualizarResumen();
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    botonContinuar.addEventListener("click", function () {
        irAlPaso(2);
        document.getElementById("compra-nombre").focus({ preventScroll: true });
    });

    document.querySelector(".boton-volver").addEventListener("click", function () {
        irAlPaso(1);
    });

    // Cualquier cambio en el formulario (radios y listas) actualiza todo
    formularioCompra.addEventListener("change", function (evento) {
        const campo = evento.target;

        if (campo.type === "radio" || campo.tagName === "SELECT") {
            mensajePago.textContent = "";
            actualizarFormulario();
        }
    });


    // ---------- 5.5 Formato automático de la tarjeta ----------

    const campoNumero = document.getElementById("tarjeta-numero");
    const campoTitular = document.getElementById("tarjeta-titular");
    const campoVence = document.getElementById("tarjeta-vence");
    const campoCvv = document.getElementById("tarjeta-cvv");
    const tarjetaVisual = document.querySelector(".tarjeta-visual");

    // Deja solo los números de un texto
    function soloNumeros(texto) {
        return texto.replace(/\D/g, "");
    }

    // Reconoce la marca por los primeros números
    function obtenerMarca(numero) {
        if (/^4/.test(numero)) {
            return "VISA";
        }

        if (/^(5[1-5]|2[2-7])/.test(numero)) {
            return "MASTERCARD";
        }

        if (/^3[47]/.test(numero)) {
            return "AMEX";
        }

        return "TARJETA";
    }

    campoNumero.addEventListener("input", function () {
        const numero = soloNumeros(campoNumero.value).slice(0, 16);

        // Agrupa de 4 en 4: "4111111111111111" -> "4111 1111 1111 1111"
        campoNumero.value = numero.replace(/(\d{4})(?=\d)/g, "$1 ");

        const relleno = (numero + "••••••••••••••••").slice(0, 16);
        document.querySelector(".tarjeta-numero").textContent =
            relleno.replace(/(.{4})(?=.)/g, "$1 ");
        document.querySelector(".tarjeta-marca").textContent = obtenerMarca(numero);
    });

    campoTitular.addEventListener("input", function () {
        // Solo letras y espacios, en mayúsculas
        campoTitular.value = campoTitular.value
            .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "")
            .toUpperCase();

        document.querySelector(".tarjeta-titular").textContent =
            campoTitular.value || "NOMBRE APELLIDO";
    });

    campoVence.addEventListener("input", function () {
        const numeros = soloNumeros(campoVence.value).slice(0, 4);

        // Pone la barra sola: "1228" -> "12/28"
        campoVence.value = numeros.length > 2
            ? numeros.slice(0, 2) + "/" + numeros.slice(2)
            : numeros;

        document.querySelector(".tarjeta-vence").textContent = campoVence.value || "MM/AA";
    });

    campoCvv.addEventListener("input", function () {
        campoCvv.value = soloNumeros(campoCvv.value).slice(0, 4);
        document.querySelector(".tarjeta-cvv").textContent =
            "•".repeat(campoCvv.value.length) || "•••";
    });

    // Al escribir el CVV la tarjeta se da vuelta
    campoCvv.addEventListener("focus", function () {
        tarjetaVisual.classList.add("girada");
    });

    campoCvv.addEventListener("blur", function () {
        tarjetaVisual.classList.remove("girada");
    });

    // Los campos solo numéricos no aceptan letras
    ["compra-dni", "compra-telefono", "yape-celular", "yape-codigo", "transferencia-operacion"].forEach(function (id) {
        const campo = document.getElementById(id);

        campo.addEventListener("input", function () {
            campo.value = soloNumeros(campo.value);
        });
    });

    // Botones "Usar" de las tarjetas de prueba
    document.querySelectorAll("[data-tarjeta]").forEach(function (boton) {
        boton.addEventListener("click", function () {
            campoNumero.value = boton.dataset.tarjeta;
            campoNumero.dispatchEvent(new Event("input"));
            validarCampoCompra(campoNumero);
            campoTitular.focus();
        });
    });


    // ---------- 5.6 Validación de los datos ----------

    // Algoritmo de Luhn: la forma en que se comprueba si un
    // número de tarjeta está bien escrito
    function pasaLuhn(numero) {
        let suma = 0;

        for (let i = 0; i < numero.length; i++) {
            let digito = Number(numero[numero.length - 1 - i]);

            if (i % 2 === 1) {
                digito = digito * 2;

                if (digito > 9) {
                    digito = digito - 9;
                }
            }

            suma = suma + digito;
        }

        return suma % 10 === 0;
    }

    function vencimientoValido(texto) {
        if (!/^\d{2}\/\d{2}$/.test(texto)) {
            return false;
        }

        const mes = Number(texto.slice(0, 2));
        const anio = 2000 + Number(texto.slice(3));
        const hoy = new Date();

        if (mes < 1 || mes > 12) {
            return false;
        }

        // Vale hasta el último día del mes que dice la tarjeta
        return anio > hoy.getFullYear() ||
            (anio === hoy.getFullYear() && mes >= hoy.getMonth() + 1);
    }

    // Cada tipo de campo tiene su regla (atributo data-validar)
    const reglas = {
        nombre: function (valor) {
            return valor.length >= 5 && valor.includes(" ")
                ? "" : "Escribe tu nombre y apellido.";
        },
        dni: function (valor) {
            return /^\d{8}$/.test(valor) ? "" : "El DNI tiene 8 dígitos.";
        },
        correo: function (valor) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)
                ? "" : "Escribe un correo válido, por ejemplo nombre@correo.com.";
        },
        celular: function (valor) {
            return /^9\d{8}$/.test(valor) ? "" : "El celular tiene 9 dígitos y empieza con 9.";
        },
        direccion: function (valor) {
            return valor.length >= 8 ? "" : "Escribe tu dirección completa.";
        },
        opcion: function (valor) {
            return valor !== "" ? "" : "Elige una opción.";
        },
        dia: function (valor) {
            return valor !== "" ? "" : "Elige un día en el calendario.";
        },
        horario: function (valor) {
            return valor !== "" ? "" : "Elige un horario.";
        },
        tarjeta: function (valor) {
            const numero = soloNumeros(valor);
            return numero.length >= 15 && pasaLuhn(numero)
                ? "" : "El número de tarjeta no es válido.";
        },
        vencimiento: function (valor) {
            return vencimientoValido(valor) ? "" : "Fecha no válida o vencida (MM/AA).";
        },
        cvv: function (valor) {
            return /^\d{3,4}$/.test(valor) ? "" : "El CVV tiene 3 o 4 dígitos.";
        },
        codigo: function (valor) {
            return /^\d{6}$/.test(valor) ? "" : "El código tiene 6 dígitos.";
        },
        operacion: function (valor) {
            return /^\d{6,12}$/.test(valor) ? "" : "El número de operación tiene de 6 a 12 dígitos.";
        }
    };

    function validarCampoCompra(campo) {
        const textoError = reglas[campo.dataset.validar](campo.value.trim());

        // Crea el espacio del mensaje de error la primera vez
        let error = document.getElementById("error-" + campo.id);

        if (!error) {
            error = document.createElement("small");
            error.className = "error-campo";
            error.id = "error-" + campo.id;
            campo.setAttribute("aria-describedby", error.id);
            campo.insertAdjacentElement("afterend", error);
        }

        error.textContent = textoError;
        campo.classList.toggle("campo-invalido", textoError !== "");
        campo.classList.toggle("campo-valido", textoError === "");
        campo.setAttribute("aria-invalid", textoError !== "");

        return textoError === "";
    }

    // Se revisa al salir de un campo, y otra vez mientras se corrige
    formularioCompra.addEventListener("focusout", function (evento) {
        const campo = evento.target;

        if (campo.dataset.validar && campo.value.trim() !== "") {
            validarCampoCompra(campo);
        }
    });

    formularioCompra.addEventListener("input", function (evento) {
        const campo = evento.target;

        if (campo.dataset.validar && campo.classList.contains("campo-invalido")) {
            validarCampoCompra(campo);
        }
    });

    function validarCompra() {
        let todoCorrecto = true;

        formularioCompra.querySelectorAll("[data-validar]").forEach(function (campo) {
            // Los campos de partes ocultas no se revisan
            if (campo.closest("[hidden]")) {
                return;
            }

            if (!validarCampoCompra(campo)) {
                todoCorrecto = false;
            }
        });

        const terminos = document.getElementById("compra-terminos");

        document.querySelector(".error-terminos").textContent = terminos.checked
            ? "" : "Debes aceptar los términos para continuar.";

        if (!terminos.checked) {
            todoCorrecto = false;
        }

        return todoCorrecto;
    }


    // ---------- 5.7 Pagar (simulado) ----------

    formularioCompra.addEventListener("submit", function (evento) {
        evento.preventDefault();
        mensajePago.textContent = "";

        if (!validarCompra()) {
            const primerError = formularioCompra.querySelector(".campo-invalido") ||
                document.getElementById("compra-terminos");
            // Los campos del calendario están ocultos: se lleva la vista a su tarjeta
            if (primerError.type === "hidden") {
                primerError.closest(".agenda-servicio").scrollIntoView({ behavior: "smooth", block: "center" });
            } else {
                primerError.focus();
            }
            mensajePago.textContent = "Revisa los datos marcados en rojo.";
            return;
        }

        // "Procesando..." durante 2.5 segundos, como si respondiera el banco
        procesando.hidden = false;
        botonPagar.disabled = true;

        setTimeout(function () {
            procesando.hidden = true;
            botonPagar.disabled = false;

            // La tarjeta de prueba 4000 0000 0000 0002 siempre se rechaza
            if (metodoElegido() === "tarjeta" &&
                soloNumeros(campoNumero.value) === "4000000000000002") {
                mensajePago.textContent =
                    "Pago rechazado por el banco (simulación). Prueba con otra tarjeta.";
                campoNumero.focus();
                return;
            }

            mostrarConfirmacion();
        }, 2500);
    });


    // ---------- 5.8 Confirmación y comprobante ----------

    // Arma una fila del comprobante: etiqueta a la izquierda, valor a la derecha
    function fila(etiqueta, valor, clase) {
        return `
            <div class="comprobante-fila ${clase || ""}">
                <span>${etiqueta}</span>
                <strong>${valor}</strong>
            </div>
        `;
    }

    function mostrarConfirmacion() {
        const carrito = leerCarrito();
        const opciones = leerOpciones();
        const totales = calcularTotales(carrito, opciones);
        const hoy = new Date();
        const metodo = metodoElegido();

        const nombreCompleto = document.getElementById("compra-nombre").value.trim();
        const direccion = document.getElementById("compra-direccion").value.trim() +
            ", " + opciones.distrito;

        // Cómo se pagó y en qué estado quedó
        let textoPago = "";
        let textoEstado = "Tu pago fue aprobado.";

        if (metodo === "tarjeta") {
            const numero = soloNumeros(campoNumero.value);
            const cuotas = document.getElementById("tarjeta-cuotas").value;

            // Solo los últimos 4 números, como en una tienda real
            textoPago = obtenerMarca(numero) + " •••• " + numero.slice(-4);

            if (cuotas !== "1") {
                textoPago = textoPago + " (" + cuotas + " cuotas)";
            }
        }

        if (metodo === "yape") {
            textoPago = "Yape o Plin";
        }

        if (metodo === "transferencia") {
            textoPago = "Transferencia, operación N° " +
                document.getElementById("transferencia-operacion").value.trim();
            textoEstado = "Recibimos tu transferencia.";
        }

        // Si hay servicios, se avisa que la cita quedó agendada
        const textos = TEXTOS[tipoDeCarrito(carrito)];

        if (totales.tieneServicios) {
            const varias = carrito.filter(esServicio).length > 1;
            textoEstado = textoEstado.slice(0, -1) +
                (varias ? " y tus citas están agendadas." : " y tu cita está agendada.");
        }

        let html = "";
        html += fila("Fecha", hoy.toLocaleDateString("es-PE") + " " +
            hoy.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }));
        html += fila("Cliente", nombreCompleto);
        html += fila("Pago", textoPago);

        // Bloque de PRODUCTOS: cómo y cuándo se entregan
        if (totales.tieneProductos) {
            const fechaEntrega = calcularFechaEntrega(opciones.entrega, opciones.distrito);

            html += "<h3>Entrega de productos</h3>";

            if (opciones.entrega === "tienda") {
                html += fila("Recojo en", "Av. Tecnología 245, Barranca");
                html += fila("Listo desde", fechaLarga(fechaEntrega));
            } else {
                html += fila("Enviar a", direccion);
                html += fila("Llega el", fechaLarga(fechaEntrega));
            }
        }

        // Bloque de SERVICIOS: cada uno con su cita
        if (totales.tieneServicios) {
            html += "<h3>Servicios agendados</h3>";

            carrito.filter(esServicio).forEach(function (linea, indice) {
                const item = buscarItem(linea.id);
                const clave = opciones.modalidades[linea.id];
                const dia = textoAFecha(document.getElementById("fecha-" + linea.id).value);
                const tecnico = TECNICOS[(dia.getDate() + indice) % TECNICOS.length];

                let lugar = MODALIDADES[clave].detalle;

                if (clave === "domicilio") {
                    lugar = direccion;
                }

                html += `
                    <div class="cita-servicio">
                        <strong>${item.nombre} × ${linea.cantidad}</strong>
                        <span>${MODALIDADES[clave].nombre}: ${lugar}</span>
                        <span>${textoCita(linea.id)}</span>
                        <span>Técnico asignado: ${tecnico}</span>
                    </div>
                `;
            });
        }

        // Detalle de lo que se paga
        html += "<h3>Detalle</h3>";
        html += "<ul class=\"comprobante-items\">" + carrito.map(function (linea) {
            const item = buscarItem(linea.id);

            return `
                <li>
                    <span>${linea.cantidad} × ${item.nombre}</span>
                    <span>${formatearPrecio(item.precio * linea.cantidad)}</span>
                </li>
            `;
        }).join("") + "</ul>";

        if (totales.tieneProductos) {
            html += fila(opciones.entrega === "tienda" ? "Recojo en tienda" : "Envío",
                textoEnvio(totales, opciones));
        }

        if (totales.visitas > 0) {
            html += fila("Visitas técnicas", formatearPrecio(totales.visitas));
        }

        // Todos los pagos son por adelantado
        const etiquetaTotal = "Total pagado";

        html += fila(etiquetaTotal,
            formatearPrecio(totales.total), "comprobante-total");

        document.querySelector(".comprobante").innerHTML = html;
        document.querySelector(".confirmacion-titulo").textContent = textos.titulo;
        document.querySelector(".texto-numero").textContent = textos.numero;
        document.querySelector(".texto-correo").textContent = textos.correo;
        document.querySelector(".aviso-demo").textContent = textos.demo;
        document.querySelector(".estado-pago").textContent = textoEstado;
        document.querySelector(".confirmacion-nombre").textContent = nombreCompleto.split(" ")[0];
        document.querySelector(".numero-pedido").textContent =
            textos.prefijo + Date.now().toString().slice(-6);
        document.querySelector(".confirmacion-correo").textContent =
            document.getElementById("compra-correo").value.trim();

        // Los datos de la tarjeta se borran del formulario
        formularioCompra.reset();
        vaciarCarrito();

        carritoContenido.hidden = true;
        confirmacion.hidden = false;
        marcarPaso(3);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelector(".boton-imprimir").addEventListener("click", function () {
        window.print();
    });
}
