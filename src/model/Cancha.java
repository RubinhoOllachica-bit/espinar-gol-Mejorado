package com.espinargol.reservas.model;

import jakarta.persistence.*;

@Entity
@Table(name = "canchas", indexes = {
    @Index(name = "idx_cancha_tipo", columnList = "tipo")
})
public class Cancha {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nombre;
    private String tipo;
    private String distrito;
    private double precioHora;
    private double precioEvento;
    private String imagen;
    private String descripcion;

    public Cancha() {}

    public Cancha(Long id, String nombre, String tipo, String distrito, double precioHora, double precioEvento, String imagen, String descripcion) {
        this.id = id;
        this.nombre = nombre;
        this.tipo = tipo;
        this.distrito = distrito;
        this.precioHora = precioHora;
        this.precioEvento = precioEvento;
        this.imagen = imagen;
        this.descripcion = descripcion;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }
    public String getDistrito() { return distrito; }
    public void setDistrito(String distrito) { this.distrito = distrito; }
    public double getPrecioHora() { return precioHora; }
    public void setPrecioHora(double precioHora) { this.precioHora = precioHora; }
    public double getPrecioEvento() { return precioEvento; }
    public void setPrecioEvento(double precioEvento) { this.precioEvento = precioEvento; }
    public String getImagen() { return imagen; }
    public void setImagen(String imagen) { this.imagen = imagen; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
}