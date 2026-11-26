package com.espinargol.reservas.service;

import com.espinargol.reservas.model.Cancha;
import com.espinargol.reservas.repository.CanchaRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CanchaService {
    private final CanchaRepository canchaRepository;

    public CanchaService(CanchaRepository canchaRepository) {
        this.canchaRepository = canchaRepository;
    }

    @PostConstruct
    public void cargarDatosIniciales() {
        if (canchaRepository.count() == 0) {
            canchaRepository.save(new Cancha(null, "Complejo Deportivo Los K'anas", "Fútbol 7", "Yauri - Espinar",
                    20.00, 35.00, "./img/cancha-kanas.jpg",
                    "Cancha deportiva de grass sintético con iluminación LED nocturna y camerinos."));
            canchaRepository.save(new Cancha(null, "Cancha Sintética El Sol", "Fútbol 6", "Yauri - Espinar",
                    20.00, 35.00, "./img/cancha-elsol.jpg",
                    "Cancha deportiva ideal para partidos rápidos protegidos de la lluvia."));
            canchaRepository.save(new Cancha(null, "Cancha Deportiva San Martín", "Fútbol 7", "Yauri - Espinar",
                    20.00, 35.00, "./img/cancha-sanmartin.jpg",
                    "Cancha deportiva con malla protectora, grass sintético renovado y tribuna."));
        }
    }

    public List<Cancha> listarCanchas(String tipo, String busqueda) {
        String filtroTipo = (tipo == null || tipo.isBlank()) ? "Todos" : tipo;
        String filtroTexto = (busqueda == null) ? "" : busqueda.trim();
        return canchaRepository.buscarOptimizado(filtroTipo, filtroTexto);
    }
}