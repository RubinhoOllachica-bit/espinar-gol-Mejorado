const actualizarBadge = async () => {
  const res = await window.ServicioReservas.obtener();
  const badge = document.getElementById("contador-nav");
  if (badge && res.ok) badge.textContent = res.datos.length;
};

function VistaInicio() {
  const [canchas, setCanchas] = React.useState([]);

  React.useEffect(() => {
    window.ServicioCanchas.obtenerTodas().then((r) => setCanchas(r.datos));
    actualizarBadge();
  }, []);

  return (
    <section className="grilla-canchas">
      {canchas.map((c) => <TarjetaCancha key={c.id} cancha={c} soloVista={true} />)}
    </section>
  );
}

function VistaCanchas() {
  const [canchas, setCanchas] = React.useState([]);
  const [tipo, setTipo] = React.useState("Todos");
  const [busqueda, setBusqueda] = React.useState("");
  const [elegida, setElegida] = React.useState(null);
  const [aviso, setAviso] = React.useState("");
  const notificar = (t) => { setAviso(t); setTimeout(() => setAviso(""), 2600); };

  React.useEffect(() => { actualizarBadge(); }, []);
  React.useEffect(() => {
    window.ServicioCanchas.obtenerTodas({ tipo, busqueda }).then((r) => setCanchas(r.datos));
  }, [tipo, busqueda]);

  async function confirmar(datos) {
    const res = await window.ServicioReservas.crear(datos);
    if (res.ok) {
      actualizarBadge();
      notificar(`Reserva ${res.datos.codigo} confirmada`);
      return true;
    }
    notificar(res.error);
    return false;
  }

  return (
    <React.Fragment>
      <section className="barra-filtros">
        <div className="buscador">
          <input type="search" placeholder="Buscar cancha o tipo..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
        <div className="pestanas-categoria">
          {["Todos", "Fútbol 7", "Fútbol 6"].map((t) => (
            <button key={t} className={`pestana-categoria ${tipo === t ? "activa" : ""}`} onClick={() => setTipo(t)}>{t}</button>
          ))}
        </div>
      </section>
      <section className="grilla-canchas">
        {canchas.map((c) => <TarjetaCancha key={c.id} cancha={c} alReservar={setElegida} />)}
      </section>
      <SeccionComentarios alNotificar={notificar} />
      <ModalReserva cancha={elegida} alCerrar={() => setElegida(null)} alConfirmar={confirmar} />
      {aviso && <div className="notificacion">{aviso}</div>}
    </React.Fragment>
  );
}

function VistaReservas() {
  const [reservas, setReservas] = React.useState([]);
  const [filtro, setFiltro] = React.useState("");
  const [editando, setEditando] = React.useState(null);
  const [aviso, setAviso] = React.useState("");
  const notificar = (t) => { setAviso(t); setTimeout(() => setAviso(""), 2500); };

  React.useEffect(() => {
    window.ServicioReservas.obtener().then((r) => { setReservas(r.datos); actualizarBadge(); });
  }, []);

  async function guardarEdicion(codigo, cambios) {
    const res = await window.ServicioReservas.actualizar(codigo, cambios);
    if (res.ok) {
      setReservas(res.datos);
      notificar(`Reserva ${codigo} actualizada`);
      return true;
    }
    notificar(res.error);
    return false;
  }

  async function cancelar(codigo) {
    const res = await window.ServicioReservas.cancelar(codigo);
    setReservas(res.datos);
    actualizarBadge();
    notificar(`Reserva ${codigo} cancelada`);
  }

  const filtradas = reservas.filter((r) => {
    const q = filtro.toLowerCase().trim();
    if (!q) return true;
    return r.nombreCliente.toLowerCase().includes(q) || r.dni.includes(q) || r.codigo.toLowerCase().includes(q);
  });

  const total = filtradas.reduce((acc, r) => acc + r.montoTotal, 0);

  return (
    <section className="panel-blanco">
      <div className="barra-filtros">
        <div className="buscador">
          <input type="search" placeholder="Filtrar por cliente, DNI o código..." value={filtro} onChange={(e) => setFiltro(e.target.value)} />
        </div>
        <div><strong>Registros mostrados: {filtradas.length}</strong></div>
      </div>

      {filtradas.length === 0 ? (
        <div className="caja-estado">No se encontraron reservas. <a href="./canchas.html">Ir a Canchas</a></div>
      ) : (
        <React.Fragment>
          {filtradas.map((r) => (
            <div className="item-reserva" key={r.codigo}>
              <div>
                <strong>{r.codigo}</strong> — {r.canchaNombre} ({r.tipo})
                <div style={{ fontSize: "0.86rem", color: "#475569" }}>
                  {r.fecha} | {r.horaInicio} a {r.horaFin} ({r.horas} h - {r.tipoEvento})
                </div>
                <div style={{ fontSize: "0.85rem" }}>
                  {r.nombreCliente} | DNI: {r.dni} | {r.detallePago}
                </div>
              </div>
              <div className="acciones-reserva">
                <strong>S/ {r.montoTotal.toFixed(2)}</strong>
                <button className="boton boton-secundario" onClick={() => setEditando(r)}>Editar</button>
                <button className="boton boton-peligro" onClick={() => cancelar(r.codigo)}>Cancelar</button>
              </div>
            </div>
          ))}
          <div style={{ marginTop: "1rem", textAlign: "right", fontWeight: 700, color: "#1e3a8a" }}>
            Total acumulado: S/ {total.toFixed(2)}
          </div>
        </React.Fragment>
      )}
      <ModalEditarReserva reserva={editando} alCerrar={() => setEditando(null)} alGuardar={guardarEdicion} />
      {aviso && <div className="notificacion">{aviso}</div>}
    </section>
  );
}

if (document.getElementById("app-inicio-canchas")) ReactDOM.createRoot(document.getElementById("app-inicio-canchas")).render(<VistaInicio />);
if (document.getElementById("app-canchas")) ReactDOM.createRoot(document.getElementById("app-canchas")).render(<VistaCanchas />);
if (document.getElementById("app-reservas")) ReactDOM.createRoot(document.getElementById("app-reservas")).render(<VistaReservas />);