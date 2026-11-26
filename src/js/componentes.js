function TarjetaCancha({ cancha, alReservar, soloVista }) {
  const [sinFoto, setSinFoto] = React.useState(false);
  return (
    <article className="tarjeta-cancha">
      <div className="imagen-cancha">
        <span className="etiqueta-tipo">{cancha.tipo}</span>
        {!sinFoto ? (
          <img src={cancha.imagen} alt={cancha.nombre} className="foto-cancha" onError={() => setSinFoto(true)} />
        ) : (
          <span className="texto-sin-foto">Coloca: {cancha.imagen.replace("./", "")}</span>
        )}
      </div>
      <div className="cuerpo-cancha">
        <h2 className="titulo-cancha">{cancha.nombre}</h2>
        <p className="descripcion-cancha"><strong>{cancha.distrito}:</strong> {cancha.descripcion}</p>
        <div className="pie-cancha">
          <span className="precio-cancha">S/ {cancha.precioHora.toFixed(2)} / h</span>
          {soloVista ? (
            <a href="./canchas.html" className="boton boton-primario">Ver y reservar</a>
          ) : (
            <button className="boton boton-primario" onClick={() => alReservar(cancha)}>Reservar</button>
          )}
        </div>
      </div>
    </article>
  );
}

function ModalReserva({ cancha, alCerrar, alConfirmar }) {
  const [fecha, setFecha] = React.useState("2026-11-27");
  const [horaInicio, setHoraInicio] = React.useState("18:00");
  const [horaFin, setHoraFin] = React.useState("19:00");
  const [tipoEvento, setTipoEvento] = React.useState("Recreativo");
  const [nombre, setNombre] = React.useState("");
  const [dni, setDni] = React.useState("");
  const [telefono, setTelefono] = React.useState("");
  const [metodoPago, setMetodoPago] = React.useState("Presencial");

  if (!cancha) return null;
  const horas = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  const calc = window.ServicioReservas.calcularMonto(cancha, horaInicio, horaFin, tipoEvento);

  async function enviar(e) {
    e.preventDefault();
    const ok = await alConfirmar({ cancha, fecha, horaInicio, horaFin, tipoEvento, nombre, dni, telefono, metodoPago });
    if (ok) {
      setNombre("");
      setDni("");
      setTelefono("");
      alCerrar();
    }
  }

  return (
    <div className="fondo-modal" onClick={alCerrar}>
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.7rem" }}>
          <h2 className="titulo-seccion">Reservar: {cancha.nombre}</h2>
          <button className="boton" onClick={alCerrar}>Cerrar</button>
        </div>
        <p className="texto-instruccion" style={{ marginBottom: "0.7rem" }}>
          Normal: S/ {cancha.precioHora}/h | Evento: S/ {cancha.precioEvento}/h
        </p>
        <form onSubmit={enviar}>
          <input className="campo-formulario" placeholder="Nombre completo" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
          <div className="grilla-dos-columnas">
            <input className="campo-formulario" maxLength="8" placeholder="DNI (8 dígitos)" value={dni} onChange={(e) => setDni(e.target.value)} required />
            <input className="campo-formulario" maxLength="9" placeholder="Celular (9 dígitos)" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />
          </div>
          <div className="grilla-dos-columnas">
            <input className="campo-formulario" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
            <select className="campo-formulario" value={tipoEvento} onChange={(e) => setTipoEvento(e.target.value)}>
              <option value="Recreativo">Jugar (Normal)</option>
              <option value="Evento">Evento / Torneo</option>
            </select>
          </div>
          <div className="grilla-dos-columnas">
            <select className="campo-formulario" value={horaInicio} onChange={(e) => setHoraInicio(e.target.value)}>
              {horas.slice(0, -1).map((h) => <option key={h} value={h}>Desde {h}</option>)}
            </select>
            <select className="campo-formulario" value={horaFin} onChange={(e) => setHoraFin(e.target.value)}>
              {horas.slice(1).map((h) => <option key={h} value={h}>Hasta {h}</option>)}
            </select>
          </div>
          <select className="campo-formulario" value={metodoPago} onChange={(e) => setMetodoPago(e.target.value)}>
            <option value="Presencial">Presencial en cancha</option>
            <option value="Yape">Medio digital (Yape)</option>
          </select>
          {metodoPago === "Yape" && (
            <div className="caja-yape">Pago de prueba Yape al número: <strong>XXXXXXXXX</strong></div>
          )}
          <div className="resumen-monto">
            <span>{calc.horas > 0 ? `${calc.horas} h x S/ ${calc.tarifa}` : "Horario inválido"}</span>
            <strong>Total: S/ {calc.total.toFixed(2)}</strong>
          </div>
          <button type="submit" className="boton boton-primario" style={{ width: "100%", marginTop: "0.7rem" }} disabled={calc.horas <= 0}>
            Confirmar Reserva
          </button>
        </form>
      </div>
    </div>
  );
}

function ModalEditarReserva({ reserva, alCerrar, alGuardar }) {
  const [fecha, setFecha] = React.useState(reserva ? reserva.fecha : "");
  const [horaInicio, setHoraInicio] = React.useState(reserva ? reserva.horaInicio : "18:00");
  const [horaFin, setHoraFin] = React.useState(reserva ? reserva.horaFin : "19:00");
  const [tipoEvento, setTipoEvento] = React.useState(reserva ? reserva.tipoEvento : "Recreativo");
  const [metodoPago, setMetodoPago] = React.useState(reserva ? reserva.metodoPago : "Presencial");

  React.useEffect(() => {
    if (reserva) {
      setFecha(reserva.fecha);
      setHoraInicio(reserva.horaInicio);
      setHoraFin(reserva.horaFin);
      setTipoEvento(reserva.tipoEvento);
      setMetodoPago(reserva.metodoPago || "Presencial");
    }
  }, [reserva]);

  if (!reserva) return null;
  const horas = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  const canchaInfo = { precioHora: 20, precioEvento: 35 };
  const calc = window.ServicioReservas.calcularMonto(canchaInfo, horaInicio, horaFin, tipoEvento);

  async function guardarCambios(e) {
    e.preventDefault();
    const ok = await alGuardar(reserva.codigo, { fecha, horaInicio, horaFin, tipoEvento, metodoPago });
    if (ok) alCerrar();
  }

  return (
    <div className="fondo-modal" onClick={alCerrar}>
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.7rem" }}>
          <h2 className="titulo-seccion">Editar {reserva.codigo}</h2>
          <button className="boton" onClick={alCerrar}>Cerrar</button>
        </div>
        <p className="texto-instruccion" style={{ marginBottom: "0.7rem" }}>
          Cliente: <strong>{reserva.nombreCliente}</strong> — {reserva.canchaNombre}
        </p>
        <form onSubmit={guardarCambios}>
          <div className="grilla-dos-columnas">
            <input className="campo-formulario" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
            <select className="campo-formulario" value={tipoEvento} onChange={(e) => setTipoEvento(e.target.value)}>
              <option value="Recreativo">Jugar (Normal)</option>
              <option value="Evento">Evento / Torneo</option>
            </select>
          </div>
          <div className="grilla-dos-columnas">
            <select className="campo-formulario" value={horaInicio} onChange={(e) => setHoraInicio(e.target.value)}>
              {horas.slice(0, -1).map((h) => <option key={h} value={h}>Desde {h}</option>)}
            </select>
            <select className="campo-formulario" value={horaFin} onChange={(e) => setHoraFin(e.target.value)}>
              {horas.slice(1).map((h) => <option key={h} value={h}>Hasta {h}</option>)}
            </select>
          </div>
          <select className="campo-formulario" value={metodoPago} onChange={(e) => setMetodoPago(e.target.value)}>
            <option value="Presencial">Presencial en cancha</option>
            <option value="Yape">Medio digital (Yape)</option>
          </select>
          <div className="resumen-monto">
            <span>{calc.horas > 0 ? `${calc.horas} h x S/ ${calc.tarifa}` : "Horario inválido"}</span>
            <strong>Nuevo Total: S/ {calc.total.toFixed(2)}</strong>
          </div>
          <button type="submit" className="boton boton-primario" style={{ width: "100%", marginTop: "0.7rem" }} disabled={calc.horas <= 0}>
            Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  );
}

function SeccionComentarios({ alNotificar }) {
  const [lista, setLista] = React.useState([]);
  const [autor, setAutor] = React.useState("");
  const [cancha, setCancha] = React.useState("Complejo Deportivo Los K'anas");
  const [texto, setTexto] = React.useState("");

  React.useEffect(() => { window.ServicioComentarios.obtener().then((r) => setLista(r.datos)); }, []);

  async function publicar(e) {
    e.preventDefault();
    const res = await window.ServicioComentarios.agregar({ autor, cancha, texto });
    if (res.ok) {
      setLista(res.datos);
      setAutor("");
      setTexto("");
      alNotificar("Comentario publicado");
    }
  }

  return (
    <section className="panel-blanco seccion-comentarios">
      <h2 className="titulo-seccion">Comentarios y Opiniones</h2>
      <form onSubmit={publicar} className="form-comentario">
        <div className="grilla-dos-columnas">
          <input className="campo-formulario" placeholder="Tu nombre" value={autor} onChange={(e) => setAutor(e.target.value)} required />
          <select className="campo-formulario" value={cancha} onChange={(e) => setCancha(e.target.value)}>
            <option>Complejo Deportivo Los K'anas</option>
            <option>Cancha Sintética El Sol</option>
            <option>Cancha Deportiva San Martín</option>
          </select>
        </div>
        <textarea className="campo-formulario" rows="2" placeholder="Escribe tu comentario..." value={texto} onChange={(e) => setTexto(e.target.value)} required></textarea>
        <button type="submit" className="boton boton-primario">Publicar comentario</button>
      </form>
      <div className="lista-comentarios">
        {lista.map((c) => (
          <article className="tarjeta-comentario" key={c.id}>
            <div>
              <strong>{c.autor}</strong> <span style={{ fontSize: "0.82rem", color: "#64748b" }}>en {c.cancha} - {c.fecha}</span>
              <p style={{ marginTop: "0.25rem" }}>{c.texto}</p>
            </div>
            <button className="boton-like" onClick={() => window.ServicioComentarios.darLike(c.id).then((r) => setLista(r.datos))}>
              Me gusta ({c.likes})
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}