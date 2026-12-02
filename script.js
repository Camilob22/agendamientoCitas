document.addEventListener("DOMContentLoaded", () => {
  // --- 1. CARRUSEL (index.html) ---
  const carrusel = document.querySelector(".carrusel");
  if (carrusel) {
    const diapositivas = carrusel.querySelectorAll(".diapositiva");
    const indicadores = carrusel.querySelectorAll(".indicador");
    const btnPrev = carrusel.querySelector(".carrusel-btn.prev");
    const btnNext = carrusel.querySelector(".carrusel-btn.next");

    let indiceActual = 0;
    let intervalo;

    function mostrarDiapositiva(nuevoIndice) {
      diapositivas[indiceActual].classList.remove("activa");
      indicadores[indiceActual].classList.remove("activo");

      indiceActual = (nuevoIndice + diapositivas.length) % diapositivas.length;

      diapositivas[indiceActual].classList.add("activa");
      indicadores[indiceActual].classList.add("activo");
    }

    function iniciarAutoPlay() {
      intervalo = setInterval(() => {
        mostrarDiapositiva(indiceActual + 1);
      }, 5000);
    }

    function reiniciarAutoPlay() {
      clearInterval(intervalo);
      iniciarAutoPlay();
    }

    btnNext.addEventListener("click", () => {
      mostrarDiapositiva(indiceActual + 1);
      reiniciarAutoPlay();
    });

    btnPrev.addEventListener("click", () => {
      mostrarDiapositiva(indiceActual - 1);
      reiniciarAutoPlay();
    });

    indicadores.forEach((punto) => {
      punto.addEventListener("click", () => {
        const indice = Number(punto.dataset.indice);
        mostrarDiapositiva(indice);
        reiniciarAutoPlay();
      });
    });

    carrusel.addEventListener("mouseenter", () => clearInterval(intervalo));
    carrusel.addEventListener("mouseleave", iniciarAutoPlay);

    iniciarAutoPlay();
  }

  // --- 2. LOGIN Y REGISTRO (index.html) ---
  const tituloAuth = document.getElementById("titulo-auth");
  const formLogin = document.getElementById("form-login");
  const formRegistro = document.getElementById("form-registro");
  const btnIrRegistro = document.getElementById("ir-registro");
  const btnIrLogin = document.getElementById("ir-login");
  const mensajeAuth = document.getElementById("mensaje-auth");

  if (formLogin && formRegistro) {
    let usuarioRegistrado = null;

    function mostrarMensaje(texto, tipo) {
      mensajeAuth.textContent = texto;
      mensajeAuth.className = `mensaje-auth ${tipo}`;
    }

    btnIrRegistro.addEventListener("click", () => {
      formLogin.classList.add("oculto");
      formRegistro.classList.remove("oculto");
      tituloAuth.textContent = "Registrarse";
      mostrarMensaje("", "");
    });

    btnIrLogin.addEventListener("click", () => {
      formRegistro.classList.add("oculto");
      formLogin.classList.remove("oculto");
      tituloAuth.textContent = "Iniciar Sesión";
      mostrarMensaje("", "");
    });

    formRegistro.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("reg-nombre").value.trim();
      const documento = document.getElementById("reg-documento").value.trim();
      const correo = document.getElementById("reg-correo").value.trim();
      const password = document.getElementById("reg-password").value;

      usuarioRegistrado = { nombre, documento, correo, password };
      formRegistro.reset();

      formRegistro.classList.add("oculto");
      formLogin.classList.remove("oculto");
      tituloAuth.textContent = "Iniciar Sesión";
      mostrarMensaje(
        `¡Registro exitoso, ${nombre}! Ya puedes iniciar sesión.`,
        "exito",
      );
    });

    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const usuario = document.getElementById("usuario").value.trim();
      const password = document.getElementById("password").value;

      if (
        usuarioRegistrado &&
        (usuario === usuarioRegistrado.correo ||
          usuario === usuarioRegistrado.documento) &&
        password === usuarioRegistrado.password
      ) {
        mostrarMensaje(`Bienvenido(a), ${usuarioRegistrado.nombre}.`, "exito");
      } else if (!usuarioRegistrado) {
        mostrarMensaje("Primero regístrate o ingresa con tus datos.", "error");
      } else {
        mostrarMensaje("Usuario o contraseña incorrectos.", "error");
      }
    });
  }

  // --- 3. GESTIÓN DE CITAS MÉDICAS (servicios.html) ---
  const modalCita = document.getElementById("modal-cita");
  if (modalCita) {
    const btnNuevaCita = document.getElementById("btn-nueva-cita");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal");
    const formCita = document.getElementById("form-cita");
    const selectHora = document.getElementById("cita-hora");
    for (let m = 6 * 60 + 15; m <= 19 * 60; m += 15) {
      const h24 = Math.floor(m / 60);
      const min = m % 60;
      const periodo = h24 >= 12 ? "PM" : "AM";
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      const textoHora = `${h12}:${String(min).padStart(2, "0")} ${periodo}`;

      const opcion = document.createElement("option");
      opcion.value = textoHora;
      opcion.textContent = textoHora;
      selectHora.appendChild(opcion);
    }

    const tabAgendadas = document.getElementById("tab-agendadas");
    const tabHistorial = document.getElementById("tab-historial");
    const vistaAgendadas = document.getElementById("vista-agendadas");
    const vistaHistorial = document.getElementById("vista-historial");

    const citasVacio = document.getElementById("citas-vacio");
    const listaCitas = document.getElementById("lista-citas");
    const historialVacio = document.getElementById("historial-vacio");
    const listaHistorial = document.getElementById("lista-historial");

    let citasAgendadas = [];
    let citasHistorial = [];

    function renderizarCitas() {
      listaCitas.innerHTML = "";

      if (citasAgendadas.length === 0) {
        citasVacio.classList.remove("oculto");
        listaCitas.classList.add("oculto");
      } else {
        citasVacio.classList.add("oculto");
        listaCitas.classList.remove("oculto");

        citasAgendadas.forEach((cita, index) => {
          const card = document.createElement("div");
          card.className = "tarjeta-cita";
          card.innerHTML = `
            <div class="info-cita">
              <h3>${cita.especialidad}</h3>
              <p><strong>Profesional:</strong> ${cita.medico}</p>
              <p><strong>Fecha y hora:</strong> ${cita.fecha} - ${cita.hora}</p>
              <p><strong>Motivo:</strong> ${cita.motivo}</p>
            </div>
            <button type="button" class="btn-cancelar" data-index="${index}">Cancelar</button>
          `;
          listaCitas.appendChild(card);
        });
      }

      listaHistorial.innerHTML = "";
      if (citasHistorial.length === 0) {
        historialVacio.classList.remove("oculto");
        listaHistorial.classList.add("oculto");
      } else {
        historialVacio.classList.add("oculto");
        listaHistorial.classList.remove("oculto");

        citasHistorial.forEach((cita) => {
          const card = document.createElement("div");
          card.className = "tarjeta-cita";
          card.innerHTML = `
            <div class="info-cita">
              <h3>${cita.especialidad}</h3>
              <p><strong>Profesional:</strong> ${cita.medico}</p>
              <p><strong>Fecha y hora:</strong> ${cita.fecha} - ${cita.hora}</p>
              <p><strong>Motivo:</strong> ${cita.motivo}</p>
            </div>
            <span class="estado-cancelada">Cancelada</span>
          `;
          listaHistorial.appendChild(card);
        });
      }
    }

    function activarTab(tab) {
      tabAgendadas.classList.remove("activa");
      tabHistorial.classList.remove("activa");

      if (tab === "agendadas") {
        tabAgendadas.classList.add("activa");
        vistaAgendadas.classList.remove("oculto");
        vistaHistorial.classList.add("oculto");
      } else {
        tabHistorial.classList.add("activa");
        vistaHistorial.classList.remove("oculto");
        vistaAgendadas.classList.add("oculto");
      }
    }

    btnNuevaCita.addEventListener("click", (e) => {
      e.preventDefault();
      modalCita.classList.remove("oculto");
    });

    btnCerrarModal.addEventListener("click", () => {
      modalCita.classList.add("oculto");
      formCita.reset();
    });

    modalCita.addEventListener("click", (e) => {
      if (e.target === modalCita) {
        modalCita.classList.add("oculto");
      }
    });

    tabAgendadas.addEventListener("click", (e) => {
      e.preventDefault();
      activarTab("agendadas");
    });

    tabHistorial.addEventListener("click", (e) => {
      e.preventDefault();
      activarTab("historial");
    });

    formCita.addEventListener("submit", (e) => {
      e.preventDefault();
      const nuevaCita = {
        especialidad: document.getElementById("cita-especialidad").value,
        medico: document.getElementById("cita-medico").value.trim(),
        fecha: document.getElementById("cita-fecha").value,
        hora: document.getElementById("cita-hora").value,
        motivo: document.getElementById("cita-motivo").value.trim(),
      };

      citasAgendadas.push(nuevaCita);
      formCita.reset();
      modalCita.classList.add("oculto");
      activarTab("agendadas");
      renderizarCitas();
    });

    listaCitas.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-cancelar")) {
        const index = Number(e.target.dataset.index);
        const [cancelada] = citasAgendadas.splice(index, 1);
        citasHistorial.push(cancelada);
        renderizarCitas();
      }
    });
  }

  // --- 4. FILTRO DE REPORTES (consultas.html) ---
  const inputFiltro = document.getElementById("filtro-reportes");
  const listaReportes = document.getElementById("lista-reportes");
  const reportesVacio = document.getElementById("reportes-vacio");

  if (inputFiltro && listaReportes) {
    const reportesEjemplo = [
      {
        titulo: "Resultados de Laboratorio Clínico",
        fecha: "2026-11-28",
        detalle: "Hemograma completo y perfil lipídico disponibles.",
        tipo: "Laboratorio",
      },
      {
        titulo: "Fórmula Médica - Medicina General",
        fecha: "2026-11-20",
        detalle: "Prescripción emitida por Dra. Laura Gómez.",
        tipo: "Fórmula",
      },
      {
        titulo: "Certificado de Incapacidad Médica",
        fecha: "2026-11-10",
        detalle: "Incapacidad ambulatoria por 2 días.",
        tipo: "Certificado",
      },
    ];

    function renderizarReportes(texto) {
      const termino = texto.trim().toLowerCase();
      const filtrados = reportesEjemplo.filter(
        (r) =>
          r.titulo.toLowerCase().includes(termino) ||
          r.detalle.toLowerCase().includes(termino) ||
          r.tipo.toLowerCase().includes(termino),
      );

      listaReportes.innerHTML = "";

      if (filtrados.length === 0) {
        listaReportes.classList.add("oculto");
        reportesVacio.classList.remove("oculto");
        return;
      }

      reportesVacio.classList.add("oculto");
      listaReportes.classList.remove("oculto");

      filtrados.forEach((rep) => {
        const item = document.createElement("div");
        item.className = "tarjeta-reporte";
        item.innerHTML = `
          <div>
            <h3>${rep.titulo}</h3>
            <p><strong>Fecha:</strong> ${rep.fecha}</p>
            <p>${rep.detalle}</p>
          </div>
          <span class="badge-reporte">${rep.tipo}</span>
        `;
        listaReportes.appendChild(item);
      });
    }

    inputFiltro.addEventListener("input", (e) => {
      renderizarReportes(e.target.value);
    });

    renderizarReportes("");
  }
});
