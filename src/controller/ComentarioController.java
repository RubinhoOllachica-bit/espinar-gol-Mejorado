package com.espinargol.reservas.controller;

import com.espinargol.reservas.model.Comentario;
import com.espinargol.reservas.service.ComentarioService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comentarios")
@CrossOrigin(origins = "*")
public class ComentarioController {
    private final ComentarioService comentarioService;

    public ComentarioController(ComentarioService comentarioService) {
        this.comentarioService = comentarioService;
    }

    @GetMapping
    public List<Comentario> listar() {
        return comentarioService.listar();
    }

    @PostMapping
    public ResponseEntity<?> agregar(@RequestBody Comentario comentario) {
        try {
            return ResponseEntity.ok(comentarioService.agregar(comentario));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/{id}/like")
    public List<Comentario> darLike(@PathVariable Long id) {
        return comentarioService.darLike(id);
    }
}
