package com.espinargol.reservas.service;

import com.espinargol.reservas.model.Cancha;
import com.espinargol.reservas.model.Reserva;
import com.espinargol.reservas.repository.CanchaRepository;
import com.espinargol.reservas.repository.ReservaRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Random;

@Service
public class ReservaService {
    private final ReservaRepository reservaRepository;
    private final CanchaRepository canchaRepository;
    private final Random random = new Random();

    public ReservaService(ReservaRepository reservaRepository, CanchaRepository canchaRepository) {
        this.reservaRepository = reservaRepository;
        this.canchaRepository = canchaRepository;
    }

    @PostConstruct
    public void cargarReservasDePrueba() {
        if (reservaRepository.count() > 0) return;
        String[][] datos = {
            {"RES-100101", "1", "Complejo Deportivo Los K'anas", "Fútbol 7", "2026-11-27", "08:00", "10:00", "Recreativo", "Juan Carlos Mamani Quispe", "71234501", "984112201", "Presencial"},
            {"RES-100102", "2", "Cancha Sintética El Sol", "Fútbol 6", "2026-11-27", "10:00", "12:00", "Recreativo", "María Elena Huillca Condori", "71234502", "984112202", "Yape"},
            {"RES-100103", "3", "Cancha Deportiva San Martín", "Fútbol 7", "2026-11-27", "14:00", "16:00", "Evento", "Pedro Pablo Choquevilca Hancco", "71234503", "984112203", "Yape"},
            {"RES-100104", "1", "Complejo Deportivo Los K'anas", "Fútbol 7", "2026-11-27", "16:00", "18:00", "Recreativo", "Luis Alberto Ccapa Apaza", "71234504", "984112204", "Presencial"},
            {"RES-100105", "2", "Cancha Sintética El Sol", "Fútbol 6", "2026-11-27", "18:00", "20:00", "Recreativo", "Rosa Luz Taipe Mendoza", "71234505", "984112205", "Yape"},
            {"RES-100106", "3", "Cancha Deportiva San Martín", "Fútbol 7", "2026-11-28", "08:00", "10:00", "Recreativo", "Diego Armando Llacho Puma", "71234506", "984112206", "Presencial"},
            {"RES-100107", "1", "Complejo Deportivo Los K'anas", "Fútbol 7", "2026-11-28", "10:00", "12:00", "Evento", "Club Juventud Estudiantil Yauri", "71234507", "984112207", "Yape"},
            {"RES-100108", "2", "Cancha Sintética El Sol", "Fútbol 6", "2026-11-28", "14:00", "16:00", "Recreativo", "Ana Sofía Quispe Huarca", "71234508", "984112208", "Presencial"},
            {"RES-100109", "3", "Cancha Deportiva San Martín", "Fútbol 7", "2026-11-28", "16:00", "18:00", "Recreativo", "José Miguel Flores Ticona", "71234509", "984112209", "Yape"},
            {"RES-100110", "1", "Complejo Deportivo Los K'anas", "Fútbol 7", "2026-11-28", "18:00", "21:00", "Evento", "Liga Distrital Condoroma", "71234510", "984112210", "Yape"},
            {"RES-100111", "2", "Cancha Sintética El Sol", "Fútbol 6", "2026-11-29", "09:00", "11:00", "Recreativo", "Marco Antonio Vilca Sencia", "71234511", "984112211", "Presencial"},
            {"RES-100112", "3", "Cancha Deportiva San Martín", "Fútbol 7", "2026-11-29", "11:00", "13:00", "Recreativo", "Carmen Rosa Abarca Cruz", "71234512", "984112212", "Yape"},
            {"RES-100113", "1", "Complejo Deportivo Los K'anas", "Fútbol 7", "2026-11-29", "15:00", "17:00", "Recreativo", "Renzo Gabriel Lipa Aza", "71234513", "984112213", "Presencial"},
            {"RES-100114", "2", "Cancha Sintética El Sol", "Fútbol 6", "2026-11-29", "17:00", "19:00", "Evento", "Promoción Sistemas Continental", "71234514", "984112214", "Yape"},
            {"RES-100115", "3", "Cancha Deportiva San Martín", "Fútbol 7", "2026-11-29", "19:00", "21:00", "Recreativo", "Héctor Raúl Sulla Cahuana", "71234515", "984112215", "Presencial"},
            {"RES-100116", "1", "Complejo Deportivo Los K'anas", "Fútbol 7", "2026-11-30", "08:00", "10:00", "Recreativo", "Fernando Javier Ortiz Andrad", "71234516", "984112216", "Yape"},
            {"RES-100117", "2", "Cancha Sintética El Sol", "Fútbol 6", "2026-11-30", "10:00", "12:00", "Recreativo", "Valeria Lucía Paredes Calisaya", "71234517", "984112217", "Presencial"},
            {"RES-100118", "3", "Cancha Deportiva San Martín", "Fútbol 7", "2026-11-30", "14:00", "17:00", "Evento", "Copa Interbarrios Espinar", "71234518", "984112218", "Yape"},
            {"RES-100119", "1", "Complejo Deportivo Los K'anas", "Fútbol 7", "2026-11-30", "18:00", "20:00", "Recreativo", "Alexandro Moya Chullo", "71234519", "984112219", "Presencial"},
            {"RES-100120", "2", "Cancha Sintética El Sol", "Fútbol 6", "2026-11-30", "20:00", "22:00", "Recreativo", "Doris Magdyel Mitma Quinto", "71234520", "984112220", "Yape"}
        };

        for (String[] d : datos) {
            Reserva r = new Reserva();
            int horas = Integer.parseInt(d[6].split(":")[0]) - Integer.parseInt(d[5].split(":")[0]);
            double tarifa = "Evento".equals(d[7]) ? 35.0 : 20.0;
            r.setCodigo(d[0]);
            r.setCanchaId(Long.parseLong(d[1]));
            r.setCanchaNombre(d[2]);
            r.setTipo(d[3]);
            r.setFecha(d[4]);
            r.setHoraInicio(d[5]);
            r.setHoraFin(d[6]);
            r.setHoras(horas);
            r.setTipoEvento(d[7]);
            r.setTarifaAplicada(tarifa);
            r.setMontoTotal(horas * tarifa);
            r.setNombreCliente(d[8]);
            r.setDni(d[9]);
            r.setTelefono(d[10]);
            r.setMetodoPago(d[11]);
            r.setDetallePago("Yape".equals(d[11]) ? "Yape de prueba (Nro: XXXXXXXXX)" : "Pago presencial en cancha");
            r.setEstado("Confirmada");
            reservaRepository.save(r);
        }
    }

    public List<Reserva> listarReservas() {
        return reservaRepository.findAllByOrderByFechaAscHoraInicioAsc();
    }

    public Reserva registrarReserva(Reserva req) {
        if (req.getNombreCliente() == null || req.getNombreCliente().trim().length() < 3) {
            throw new IllegalArgumentException("Ingrese su nombre completo.");
        }
        if (req.getDni() == null || !req.getDni().trim().matches("\\d{8}")) {
            throw new IllegalArgumentException("Ingrese un DNI válido de 8 dígitos.");
        }
        if (req.getTelefono() == null || !req.getTelefono().trim().matches("\\d{9}")) {
            throw new IllegalArgumentException("Ingrese un celular válido de 9 dígitos.");
        }

        Cancha cancha = canchaRepository.findById(req.getCanchaId())
                .orElseThrow(() -> new IllegalArgumentException("Cancha no encontrada."));

        int hIni = Integer.parseInt(req.getHoraInicio().split(":")[0]);
        int hFin = Integer.parseInt(req.getHoraFin().split(":")[0]);
        int horas = hFin - hIni;
        if (horas <= 0) {
            throw new IllegalArgumentException("La hora de fin debe ser mayor a la hora de inicio.");
        }

        if (reservaRepository.existeCruceHorario(cancha.getId(), req.getFecha(), req.getHoraInicio(), req.getHoraFin())) {
            throw new IllegalArgumentException("Ese rango de horas ya se encuentra reservado.");
        }

        double tarifa = "Evento".equalsIgnoreCase(req.getTipoEvento()) ? cancha.getPrecioEvento() : cancha.getPrecioHora();
        req.setCodigo("RES-" + (100000 + random.nextInt(900000)));
        req.setCanchaNombre(cancha.getNombre());
        req.setTipo(cancha.getTipo());
        req.setHoras(horas);
        req.setTarifaAplicada(tarifa);
        req.setMontoTotal(horas * tarifa);
        req.setDetallePago("Yape".equalsIgnoreCase(req.getMetodoPago())
                ? "Pago digital Yape (Nro. prueba: XXXXXXXXX)"
                : "Pago presencial en cancha");
        req.setEstado("Confirmada");

        return reservaRepository.save(req);
    }

    public List<Reserva> actualizarReserva(String codigo, Reserva cambios) {
        Reserva existente = reservaRepository.findById(codigo)
                .orElseThrow(() -> new IllegalArgumentException("Reserva no encontrada."));

        int hIni = Integer.parseInt(cambios.getHoraInicio().split(":")[0]);
        int hFin = Integer.parseInt(cambios.getHoraFin().split(":")[0]);
        int horas = hFin - hIni;
        if (horas <= 0) {
            throw new IllegalArgumentException("La hora de fin debe ser mayor a la hora de inicio.");
        }

        if (reservaRepository.existeCruceHorarioExcluyendo(codigo, existente.getCanchaId(), cambios.getFecha(), cambios.getHoraInicio(), cambios.getHoraFin())) {
            throw new IllegalArgumentException("El nuevo rango horario se cruza con otra reserva.");
        }

        double tarifa = "Evento".equalsIgnoreCase(cambios.getTipoEvento()) ? 35.0 : 20.0;
        existente.setFecha(cambios.getFecha());
        existente.setHoraInicio(cambios.getHoraInicio());
        existente.setHoraFin(cambios.getHoraFin());
        existente.setHoras(horas);
        existente.setTipoEvento(cambios.getTipoEvento());
        existente.setTarifaAplicada(tarifa);
        existente.setMontoTotal(horas * tarifa);
        existente.setMetodoPago(cambios.getMetodoPago());
        existente.setDetallePago("Yape".equalsIgnoreCase(cambios.getMetodoPago())
                ? "Pago digital Yape (Nro. prueba: XXXXXXXXX)"
                : "Pago presencial en cancha");

        reservaRepository.save(existente);
        return listarReservas();
    }

    public void cancelarReserva(String codigo) {
        reservaRepository.deleteById(codigo);
    }
}