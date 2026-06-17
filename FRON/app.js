const API_URL = "http://localhost:3000/api/turnos";

const formulario = document.querySelector("#formTurno");
const cliente = document.querySelector("#cliente");
const servicio = document.querySelector("#servicio");
const fecha = document.querySelector("#fecha");
const hora = document.querySelector("#hora");
const confirmado = document.querySelector("#confirmado");
const listado = document.querySelector("#listadoTurnos");
const mensaje = document.querySelector("#mensaje");

const btnCargar = document.querySelector("#btnCargar");
const btnTodos = document.querySelector("#btnTodos");
const btnConfirmados = document.querySelector("#btnConfirmados");
const btnNoConfirmados = document.querySelector("#btnNoConfirmados");

let turnosActuales = [];

async function cargarTurnos() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("Error al obtener turnos");
        }

        const turnos = await respuesta.json();
        turnosActuales = turnos;
        mostrarTurnos(turnosActuales);

    } catch (error) {
        mensaje.textContent = "No se pudo conectar con la API.";
        mensaje.className = "error";
        console.error(error);
    }
}

function mostrarTurnos(turnos) {
    listado.innerHTML = "";

    if (turnos.length === 0) {
        listado.innerHTML = `<p class="sin-resultados">No hay turnos para mostrar.</p>`;
        return;
    }

    turnos.forEach(turno => {
        const estaConfirmado = turno.Confirmado === true || turno.Confirmado === 1;
        const textoConfirmado = estaConfirmado ? "Confirmado" : "No confirmado";
        const claseConfirmado = estaConfirmado ? "confirmado" : "no-confirmado";

        const fechaFormateada = turno.Fecha 
            ? new Date(turno.Fecha).toLocaleDateString("es-AR")
            : "Sin fecha";

        listado.innerHTML += `
            <div class="tarjeta">
                <h3>${turno.Cliente}</h3>
                <p><strong>Servicio:</strong> ${turno.Servicio}</p>
                <p><strong>Fecha:</strong> ${fechaFormateada}</p>
                <p><strong>Hora:</strong> ${turno.Hora}</p>
                <p class="${claseConfirmado}">${textoConfirmado}</p>
            </div>
        `;
    });
}

function mostrarTodos() {
    mostrarTurnos(turnosActuales);
    mensaje.textContent = "Mostrando todos los turnos.";
    mensaje.className = "ok";
}

function mostrarConfirmados() {
    const confirmados = turnosActuales.filter(turno => {
        return turno.Confirmado === true || turno.Confirmado === 1;
    });

    mostrarTurnos(confirmados);
    mensaje.textContent = "Mostrando turnos confirmados.";
    mensaje.className = "ok";
}

function mostrarNoConfirmados() {
    const noConfirmados = turnosActuales.filter(turno => {
        return turno.Confirmado === false || turno.Confirmado === 0;
    });

    mostrarTurnos(noConfirmados);
    mensaje.textContent = "Mostrando turnos no confirmados.";
    mensaje.className = "ok";
}

async function guardarTurno(evento) {
    evento.preventDefault();

    const nuevoTurno = {
        Cliente: cliente.value.trim(),
        Servicio: servicio.value,
        Fecha: fecha.value,
        Hora: hora.value,
        Confirmado: confirmado.value === "true"
    };

    if (
        nuevoTurno.Cliente === "" ||
        nuevoTurno.Servicio === "" ||
        nuevoTurno.Fecha === "" ||
        nuevoTurno.Hora === ""
    ) {
        mensaje.textContent = "Debe completar todos los datos correctamente.";
        mensaje.className = "error";
        return;
    }

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nuevoTurno)
        });

        if (!respuesta.ok) {
            throw new Error("Error al guardar");
        }

        mensaje.textContent = "Turno guardado correctamente.";
        mensaje.className = "ok";
        formulario.reset();
        cargarTurnos();

    } catch (error) {
        mensaje.textContent = "Error al guardar el turno.";
        mensaje.className = "error";
        console.error(error);
    }
}

formulario.addEventListener("submit", guardarTurno);
btnCargar.addEventListener("click", cargarTurnos);
btnTodos.addEventListener("click", mostrarTodos);
btnConfirmados.addEventListener("click", mostrarConfirmados);
btnNoConfirmados.addEventListener("click", mostrarNoConfirmados);

cargarTurnos();