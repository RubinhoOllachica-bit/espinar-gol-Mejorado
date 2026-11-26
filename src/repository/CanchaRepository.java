package com.espinargol.reservas.repository;

import com.espinargol.reservas.model.Cancha;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface CanchaRepository extends JpaRepository<Cancha, Long> {
    @Query("SELECT c FROM Cancha c WHERE (:tipo = 'Todos' OR LOWER(c.tipo) = LOWER(:tipo)) " +
           "AND (:busqueda = '' OR LOWER(c.nombre) LIKE LOWER(CONCAT('%', :busqueda, '%')) " +
           "OR LOWER(c.tipo) LIKE LOWER(CONCAT('%', :busqueda, '%')))")
    List<Cancha> buscarOptimizado(@Param("tipo") String tipo, @Param("busqueda") String busqueda);
}