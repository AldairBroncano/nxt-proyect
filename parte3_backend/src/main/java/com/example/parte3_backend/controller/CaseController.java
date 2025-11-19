package com.example.parte3_backend.controller;

import com.example.parte3_backend.model.CaseEntity;
import com.example.parte3_backend.service.CaseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@RestController
@RequestMapping("/cases")
//@CrossOrigin(origins = "http://localhost:3000")

public class CaseController {

    @Autowired
    private CaseService service;

    @GetMapping
public List<CaseEntity> list(){return service.listAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<CaseEntity> get(@PathVariable Long id){
        return service.get(id)
                .map(c -> ResponseEntity.ok(c))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<CaseEntity> create(@RequestBody CaseEntity c){
        c.setId(null);
        return ResponseEntity.ok(service.save(c));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CaseEntity> update(@PathVariable Long id, @RequestBody CaseEntity c){
        return service.get(id).map(existing -> {
            existing.setNombre(c.getNombre());
            existing.setDescripcion(c.getDescripcion());
            existing.setEstado(c.getEstado());
            return ResponseEntity.ok(service.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id){
        service.delete(id);
        return ResponseEntity.noContent().build();
    }



}
