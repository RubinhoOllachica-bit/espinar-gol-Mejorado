package com.espinargol.reservas.service;

import com.espinargol.reservas.model.Comentario;
import com.espinargol.reservas.repository.ComentarioRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class ComentarioService {
    private final ComentarioRepository comentarioRepository;

    public ComentarioService(ComentarioRepository comentarioRepository) {
        this.comentarioRepository = comentarioRepository;
    }

    @PostConstruct
    public void cargarComentariosIniciales() {
        if (comentarioRepository.count() == 0) {
            comentarioRepository.save(new Comentario(null, "Carlos Quispe", "Complejo Deportivo Los K'anas",
                    "Muy buen grass sintético y buena iluminación para jugar de noche en Yauri.", 6, "10/11/2026"));
            comentarioRepository.save(new Comentario(null, "Luis Condori", "Cancha Sintética El Sol",
                    "Excelente opción cuando llueve porque es techada y no se suspende el partido.", 4, "11/11/2026"));
        }
    }

    public List<Comentario> listar() {
        return comentarioRepository.findAllByOrderByIdDesc();
    }

    public List<Comentario> agregar(Comentario comentario) {
        if (comentario.getAutor() == null || comentario.getAutor().trim().length() < 2) {
            throw new IllegalArgumentException("Escribe tu nombre para comentar.");
        }
        if (comentario.getTexto() == null || comentario.getTexto().trim().length() < 4) {
            throw new IllegalArgumentException("Escribe un comentario válido.");
        }
        comentario.setId(null);
        comentario.setLikes(0);
        comentario.setFecha(LocalDate.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));
        comentarioRepository.save(comentario);
        return listar();
    }

    public List<Comentario> darLike(Long id) {
        comentarioRepository.findById(id).ifPresent(c -> {
            c.setLikes(c.getLikes() + 1);
            comentarioRepository.save(c);
        });
        return listar();
    }
}