package com.espinargol.reservas.repository;

import com.espinargol.reservas.model.Reserva;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ReservaRepository extends JpaRepository<Reserva, String> {
    @Query("SELECT COUNT(r) > 0 FROM Reserva r WHERE r.canchaId = :canchaId AND r.fecha = :fecha " +
           "AND r.horaInicio < :horaFin AND r.horaFin > :horaInicio")
    boolean existeCruceHorario(@Param("canchaId") Long canchaId,
                               @Param("fecha") String fecha,
                               @Param("horaInicio") String horaInicio,
                               @Param("horaFin") String horaFin);

    @Query("SELECT COUNT(r) > 0 FROM Reserva r WHERE r.codigo <> :codigo AND r.canchaId = :canchaId " +
           "AND r.fecha = :fecha AND r.horaInicio < :horaFin AND r.horaFin > :horaInicio")
    boolean existeCruceHorarioExcluyendo(@Param("codigo") String codigo,
                                         @Param("canchaId") Long canchaId,
                                         @Param("fecha") String fecha,
                                         @Param("horaInicio") String horaInicio,
                                         @Param("horaFin") String horaFin);

    List<Reserva> findAllByOrderByFechaAscHoraInicioAsc();
}