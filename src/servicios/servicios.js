const API_BASE = "http://localhost:8080/api";

const leer = (clave, def = []) => {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : def;
  } catch {
    return def;
  }
};

const guardar = (clave, datos) => localStorage.setItem(clave, JSON.stringify(datos));

const RESERVAS_INICIALES_PRUEBA = [
  { codigo: "RES-100101", canchaId: 1, canchaNombre: "Complejo Deportivo Los K'anas", tipo: "Fútbol 7", fecha: "2026-11-27", horaInicio: "08:00", horaFin: "10:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Juan Carlos Mamani Quispe", dni: "71234501", telefono: "984112201", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100102", canchaId: 2, canchaNombre: "Cancha Sintética El Sol", tipo: "Fútbol 6", fecha: "2026-11-27", horaInicio: "10:00", horaFin: "12:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "María Elena Huillca Condori", dni: "71234502", telefono: "984112202", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100103", canchaId: 3, canchaNombre: "Cancha Deportiva San Martín", tipo: "Fútbol 7", fecha: "2026-11-27", horaInicio: "14:00", horaFin: "16:00", horas: 2, tipoEvento: "Evento", tarifaAplicada: 35, montoTotal: 70, nombreCliente: "Pedro Pablo Choquevilca Hancco", dni: "71234503", telefono: "984112203", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100104", canchaId: 1, canchaNombre: "Complejo Deportivo Los K'anas", tipo: "Fútbol 7", fecha: "2026-11-27", horaInicio: "16:00", horaFin: "18:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Luis Alberto Ccapa Apaza", dni: "71234504", telefono: "984112204", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100105", canchaId: 2, canchaNombre: "Cancha Sintética El Sol", tipo: "Fútbol 6", fecha: "2026-11-27", horaInicio: "18:00", horaFin: "20:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Rosa Luz Taipe Mendoza", dni: "71234505", telefono: "984112205", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100106", canchaId: 3, canchaNombre: "Cancha Deportiva San Martín", tipo: "Fútbol 7", fecha: "2026-11-28", horaInicio: "08:00", horaFin: "10:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Diego Armando Llacho Puma", dni: "71234506", telefono: "984112206", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100107", canchaId: 1, canchaNombre: "Complejo Deportivo Los K'anas", tipo: "Fútbol 7", fecha: "2026-11-28", horaInicio: "10:00", horaFin: "12:00", horas: 2, tipoEvento: "Evento", tarifaAplicada: 35, montoTotal: 70, nombreCliente: "Club Juventud Estudiantil Yauri", dni: "71234507", telefono: "984112207", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100108", canchaId: 2, canchaNombre: "Cancha Sintética El Sol", tipo: "Fútbol 6", fecha: "2026-11-28", horaInicio: "14:00", horaFin: "16:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Ana Sofía Quispe Huarca", dni: "71234508", telefono: "984112208", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100109", canchaId: 3, canchaNombre: "Cancha Deportiva San Martín", tipo: "Fútbol 7", fecha: "2026-11-28", horaInicio: "16:00", horaFin: "18:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "José Miguel Flores Ticona", dni: "71234509", telefono: "984112209", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100110", canchaId: 1, canchaNombre: "Complejo Deportivo Los K'anas", tipo: "Fútbol 7", fecha: "2026-11-28", horaInicio: "18:00", horaFin: "21:00", horas: 3, tipoEvento: "Evento", tarifaAplicada: 35, montoTotal: 105, nombreCliente: "Liga Distrital Condoroma", dni: "71234510", telefono: "984112210", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100111", canchaId: 2, canchaNombre: "Cancha Sintética El Sol", tipo: "Fútbol 6", fecha: "2026-11-29", horaInicio: "09:00", horaFin: "11:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Marco Antonio Vilca Sencia", dni: "71234511", telefono: "984112211", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100112", canchaId: 3, canchaNombre: "Cancha Deportiva San Martín", tipo: "Fútbol 7", fecha: "2026-11-29", horaInicio: "11:00", horaFin: "13:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Carmen Rosa Abarca Cruz", dni: "71234512", telefono: "984112212", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100113", canchaId: 1, canchaNombre: "Complejo Deportivo Los K'anas", tipo: "Fútbol 7", fecha: "2026-11-29", horaInicio: "15:00", horaFin: "17:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Renzo Gabriel Lipa Aza", dni: "71234513", telefono: "984112213", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100114", canchaId: 2, canchaNombre: "Cancha Sintética El Sol", tipo: "Fútbol 6", fecha: "2026-11-29", horaInicio: "17:00", horaFin: "19:00", horas: 2, tipoEvento: "Evento", tarifaAplicada: 35, montoTotal: 70, nombreCliente: "Promoción Sistemas Continental", dni: "71234514", telefono: "984112214", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100115", canchaId: 3, canchaNombre: "Cancha Deportiva San Martín", tipo: "Fútbol 7", fecha: "2026-11-29", horaInicio: "19:00", horaFin: "21:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Héctor Raúl Sulla Cahuana", dni: "71234515", telefono: "984112215", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100116", canchaId: 1, canchaNombre: "Complejo Deportivo Los K'anas", tipo: "Fútbol 7", fecha: "2026-11-30", horaInicio: "08:00", horaFin: "10:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Fernando Javier Ortiz Andrad", dni: "71234516", telefono: "984112216", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100117", canchaId: 2, canchaNombre: "Cancha Sintética El Sol", tipo: "Fútbol 6", fecha: "2026-11-30", horaInicio: "10:00", horaFin: "12:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Valeria Lucía Paredes Calisaya", dni: "71234517", telefono: "984112217", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100118", canchaId: 3, canchaNombre: "Cancha Deportiva San Martín", tipo: "Fútbol 7", fecha: "2026-11-30", horaInicio: "14:00", horaFin: "17:00", horas: 3, tipoEvento: "Evento", tarifaAplicada: 35, montoTotal: 105, nombreCliente: "Copa Interbarrios Espinar", dni: "71234518", telefono: "984112218", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" },
  { codigo: "RES-100119", canchaId: 1, canchaNombre: "Complejo Deportivo Los K'anas", tipo: "Fútbol 7", fecha: "2026-11-30", horaInicio: "18:00", horaFin: "20:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Alexandro Moya Chullo", dni: "71234519", telefono: "984112219", metodoPago: "Presencial", detallePago: "Pago presencial en cancha", estado: "Confirmada" },
  { codigo: "RES-100120", canchaId: 2, canchaNombre: "Cancha Sintética El Sol", tipo: "Fútbol 6", fecha: "2026-11-30", horaInicio: "20:00", horaFin: "22:00", horas: 2, tipoEvento: "Recreativo", tarifaAplicada: 20, montoTotal: 40, nombreCliente: "Doris Magdyel Mitma Quinto", dni: "71234520", telefono: "984112220", metodoPago: "Yape", detallePago: "Yape de prueba (Nro: XXXXXXXXX)", estado: "Confirmada" }
];

window.ServicioCanchas = {
  lista: [
    { id: 1, nombre: "Complejo Deportivo Los K'anas", tipo: "Fútbol 7", distrito: "Yauri - Espinar", precioHora: 20, precioEvento: 35, imagen: "./img/cancha-kanas.jpg", descripcion: "Cancha deportiva de grass sintético con iluminación LED nocturna." },
    { id: 2, nombre: "Cancha Sintética El Sol", tipo: "Fútbol 6", distrito: "Yauri - Espinar", precioHora: 20, precioEvento: 35, imagen: "./img/cancha-elsol.jpg", descripcion: "Cancha deportiva ideal para partidos rápidos sin lluvia." },
    { id: 3, nombre: "Cancha Deportiva San Martín", tipo: "Fútbol 7", distrito: "Yauri - Espinar", precioHora: 20, precioEvento: 35, imagen: "./img/cancha-sanmartin.jpg", descripcion: "Cancha deportiva con malla protectora, grass renovado y tribuna." }
  ],
  async obtenerTodas({ tipo = "Todos", busqueda = "" } = {}) {
    try {
      const params = new URLSearchParams({ tipo, busqueda });
      const res = await fetch(`${API_BASE}/canchas?${params.toString()}`);
      if (res.ok) return { ok: true, datos: await res.json() };
    } catch {}
    let res = this.lista.filter((c) => tipo === "Todos" || c.tipo === tipo);
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase();
      res = res.filter((c) => c.nombre.toLowerCase().includes(q) || c.tipo.toLowerCase().includes(q));
    }
    return { ok: true, datos: res };
  }
};

window.ServicioReservas = {
  clave: "espinar_gol_reservas_v4",
  inicializar() {
    if (!localStorage.getItem(this.clave)) {
      guardar(this.clave, RESERVAS_INICIALES_PRUEBA);
    }
  },
  calcularMonto(cancha, ini, fin, evento = "Recreativo") {
    const horas = Number(fin.split(":")[0]) - Number(ini.split(":")[0]);
    if (horas <= 0) return { horas: 0, tarifa: 0, total: 0 };
    const tarifa = evento === "Evento" ? cancha.precioEvento : cancha.precioHora;
    return { horas, tarifa, total: horas * tarifa };
  },
  async obtener() {
    this.inicializar();
    try {
      const res = await fetch(`${API_BASE}/reservas`);
      if (res.ok) {
        const datos = await res.json();
        if (Array.isArray(datos) && datos.length > 0) return { ok: true, datos };
      }
    } catch {}
    return { ok: true, datos: leer(this.clave, RESERVAS_INICIALES_PRUEBA) };
  },
  async crear({ cancha, fecha, horaInicio, horaFin, tipoEvento, nombre, dni, telefono, metodoPago }) {
    this.inicializar();
    if (!nombre || nombre.trim().length < 3) return { ok: false, error: "Ingrese su nombre completo." };
    if (!/^\d{8}$/.test(dni.trim())) return { ok: false, error: "El DNI debe tener 8 dígitos." };
    if (!/^\d{9}$/.test(telefono.trim())) return { ok: false, error: "El celular debe tener 9 dígitos." };
    const { horas, tarifa, total } = this.calcularMonto(cancha, horaInicio, horaFin, tipoEvento);
    if (horas <= 0) return { ok: false, error: "La hora final debe ser mayor a la inicial." };

    const payload = {
      canchaId: cancha.id,
      fecha,
      horaInicio,
      horaFin,
      tipoEvento,
      nombreCliente: nombre.trim(),
      dni: dni.trim(),
      telefono: telefono.trim(),
      metodoPago
    };

    try {
      const res = await fetch(`${API_BASE}/reservas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) return { ok: true, datos: await res.json() };
      if (res.status === 400) return { ok: false, error: await res.text() };
    } catch {}

    const actuales = leer(this.clave, RESERVAS_INICIALES_PRUEBA);
    const hIni = Number(horaInicio.split(":")[0]), hFin = Number(horaFin.split(":")[0]);
    const cruce = actuales.some((r) => r.canchaId === cancha.id && r.fecha === fecha && hIni < Number(r.horaFin.split(":")[0]) && hFin > Number(r.horaInicio.split(":")[0]));
    if (cruce) return { ok: false, error: "Ese horario se cruza con otra reserva." };

    const nueva = {
      codigo: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
      canchaId: cancha.id,
      canchaNombre: cancha.nombre,
      tipo: cancha.tipo,
      fecha,
      horaInicio,
      horaFin,
      horas,
      tipoEvento,
      tarifaAplicada: tarifa,
      montoTotal: total,
      nombreCliente: nombre.trim(),
      dni: dni.trim(),
      telefono: telefono.trim(),
      metodoPago,
      detallePago: metodoPago === "Yape" ? "Yape de prueba (Nro: XXXXXXXXX)" : "Pago presencial en cancha",
      estado: "Confirmada"
    };
    actuales.unshift(nueva);
    guardar(this.clave, actuales);
    return { ok: true, datos: nueva };
  },
  async actualizar(codigo, cambios) {
    this.inicializar();
    try {
      const res = await fetch(`${API_BASE}/reservas/${codigo}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cambios)
      });
      if (res.ok) return { ok: true, datos: await res.json() };
      if (res.status === 400) return { ok: false, error: await res.text() };
    } catch {}

    const actuales = leer(this.clave, RESERVAS_INICIALES_PRUEBA);
    const idx = actuales.findIndex((r) => r.codigo === codigo);
    if (idx === -1) return { ok: false, error: "Reserva no encontrada." };

    const actual = actuales[idx];
    const cancha = window.ServicioCanchas.lista.find((c) => c.id === actual.canchaId) || { precioHora: 20, precioEvento: 35 };
    const { horas, tarifa, total } = this.calcularMonto(cancha, cambios.horaInicio, cambios.horaFin, cambios.tipoEvento);
    if (horas <= 0) return { ok: false, error: "Rango de horas inválido." };

    const hIni = Number(cambios.horaInicio.split(":")[0]), hFin = Number(cambios.horaFin.split(":")[0]);
    const cruce = actuales.some((r) => r.codigo !== codigo && r.canchaId === actual.canchaId && r.fecha === cambios.fecha && hIni < Number(r.horaFin.split(":")[0]) && hFin > Number(r.horaInicio.split(":")[0]));
    if (cruce) return { ok: false, error: "El nuevo horario se cruza con otra reserva." };

    actuales[idx] = {
      ...actual,
      fecha: cambios.fecha,
      horaInicio: cambios.horaInicio,
      horaFin: cambios.horaFin,
      horas,
      tipoEvento: cambios.tipoEvento,
      tarifaAplicada: tarifa,
      montoTotal: total,
      metodoPago: cambios.metodoPago,
      detallePago: cambios.metodoPago === "Yape" ? "Yape de prueba (Nro: XXXXXXXXX)" : "Pago presencial en cancha"
    };
    guardar(this.clave, actuales);
    return { ok: true, datos: actuales };
  },
  async cancelar(codigo) {
    this.inicializar();
    try {
      const res = await fetch(`${API_BASE}/reservas/${codigo}`, { method: "DELETE" });
      if (res.ok) return { ok: true, datos: await res.json() };
    } catch {}
    const filtradas = leer(this.clave, RESERVAS_INICIALES_PRUEBA).filter((r) => r.codigo !== codigo);
    guardar(this.clave, filtradas);
    return { ok: true, datos: filtradas };
  }
};

window.ServicioComentarios = {
  clave: "espinar_gol_comentarios_v1",
  iniciales: [
    { id: 1, autor: "Carlos Quispe", cancha: "Complejo Deportivo Los K'anas", texto: "Muy buen grass sintético y buena iluminación nocturna.", likes: 6, fecha: "10/11/2026" },
    { id: 2, autor: "Luis Condori", cancha: "Cancha Sintética El Sol", texto: "Excelente porque es techada y no se suspende por lluvia.", likes: 4, fecha: "11/11/2026" }
  ],
  async obtener() {
    try {
      const res = await fetch(`${API_BASE}/comentarios`);
      if (res.ok) return { ok: true, datos: await res.json() };
    } catch {}
    return { ok: true, datos: leer(this.clave, this.iniciales) };
  },
  async agregar({ autor, cancha, texto }) {
    try {
      const res = await fetch(`${API_BASE}/comentarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ autor, cancha, texto })
      });
      if (res.ok) return { ok: true, datos: await res.json() };
    } catch {}
    const lista = [{ id: Date.now(), autor: autor.trim(), cancha, texto: texto.trim(), likes: 0, fecha: new Date().toLocaleDateString("es-PE") }, ...leer(this.clave, this.iniciales)];
    guardar(this.clave, lista);
    return { ok: true, datos: lista };
  },
  async darLike(id) {
    try {
      const res = await fetch(`${API_BASE}/comentarios/${id}/like`, { method: "POST" });
      if (res.ok) return { ok: true, datos: await res.json() };
    } catch {}
    const lista = leer(this.clave, this.iniciales).map((c) => c.id === id ? { ...c, likes: c.likes + 1 } : c);
    guardar(this.clave, lista);
    return { ok: true, datos: lista };
  }
};