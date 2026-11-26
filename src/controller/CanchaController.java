package com.espinargol.reservas.controller;

import com.espinargol.reservas.model.Cancha;
import com.espinargol.reservas.service.CanchaService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/canchas")
@CrossOrigin(origins = "*")
public class CanchaController {
    private final CanchaService canchaService;

    public CanchaController(CanchaService canchaService) {
        this.canchaService = canchaService;
    }

    @GetMapping
    public List<Cancha> obtenerTodas(
            @RequestParam(required = false, defaultValue = "Todos") String tipo,
            @RequestParam(required = false, defaultValue = "") String busqueda
    ) {
        return canchaService.listarCanchas(tipo, busqueda);
    }
}
