package com.espinargol.reservas.model;

import jakarta.persistence.*;

@Entity
@Table(name = "reservas", indexes = {
    @Index(name = "idx_reserva_disponibilidad", columnList = "canchaId, fecha, horaInicio, horaFin"),
    @Index(name = "idx_reserva_dni", columnList = "dni")
})
public class Reserva {
    @Id
    private String codigo;
    private Long canchaId;
    private String canchaNombre;
    private String tipo;
    private String fecha;
    private String horaInicio;
    private String horaFin;
    private int horas;
    private String tipoEvento;
    private double tarifaAplicada;
    private double montoTotal;
    private String nombreCliente;
    private String dni;
    private String telefono;
    private String metodoPago;
    private String detallePago;
    private String estado;

    public Reserva() {}

    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public Long getCanchaId() { return canchaId; }
    public void setCanchaId(Long canchaId) { this.canchaId = canchaId; }
    public String getCanchaNombre() { return canchaNombre; }
    public void setCanchaNombre(String canchaNombre) { this.canchaNombre = canchaNombre; }
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }
    public String getFecha() { return fecha; }
    public void setFecha(String fecha) { this.fecha = fecha; }
    public String getHoraInicio() { return horaInicio; }
    public void setHoraInicio(String horaInicio) { this.horaInicio = horaInicio; }
    public String getHoraFin() { return horaFin; }
    public void setHoraFin(String horaFin) { this.horaFin = horaFin; }
    public int getHoras() { return horas; }
    public void setHoras(int horas) { this.horas = horas; }
    public String getTipoEvento() { return tipoEvento; }
    public void setTipoEvento(String tipoEvento) { this.tipoEvento = tipoEvento; }
    public double getTarifaAplicada() { return tarifaAplicada; }
    public void setTarifaAplicada(double tarifaAplicada) { this.tarifaAplicada = tarifaAplicada; }
    public double getMontoTotal() { return montoTotal; }
    public void setMontoTotal(double montoTotal) { this.montoTotal = montoTotal; }
    public String getNombreCliente() { return nombreCliente; }
    public void setNombreCliente(String nombreCliente) { this.nombreCliente = nombreCliente; }
    public String getDni() { return dni; }
    public void setDni(String dni) { this.dni = dni; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public String getMetodoPago() { return metodoPago; }
    public void setMetodoPago(String metodoPago) { this.metodoPago = metodoPago; }
    public String getDetallePago() { return detallePago; }
    public void setDetallePago(String detallePago) { this.detallePago = detallePago; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}