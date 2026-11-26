package com.espinargol.reservas.model;

import jakarta.persistence.*;

@Entity
@Table(name = "comentarios")
public class Comentario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String autor;
    private String cancha;
    private String texto;
    private int likes;
    private String fecha;

    public Comentario() {}

    public Comentario(Long id, String autor, String cancha, String texto, int likes, String fecha) {
        this.id = id;
        this.autor = autor;
        this.cancha = cancha;
        this.texto = texto;
        this.likes = likes;
        this.fecha = fecha;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getAutor() { return autor; }
    public void setAutor(String autor) { this.autor = autor; }
    public String getCancha() { return cancha; }
    public void setCancha(String cancha) { this.cancha = cancha; }
    public String getTexto() { return texto; }
    public void setTexto(String texto) { this.texto = texto; }
    public int getLikes() { return likes; }
    public void setLikes(int likes) { this.likes = likes; }
    public String getFecha() { return fecha; }
    public void setFecha(String fecha) { this.fecha = fecha; }
}