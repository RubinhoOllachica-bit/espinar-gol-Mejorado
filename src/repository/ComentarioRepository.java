package com.espinargol.reservas.repository;

import com.espinargol.reservas.model.Comentario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ComentarioRepository extends JpaRepository<Comentario, Long> {
    List<Comentario> findAllByOrderByIdDesc();
}