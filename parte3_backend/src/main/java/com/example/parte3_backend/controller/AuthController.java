package com.example.parte3_backend.controller;

import com.example.parte3_backend.dto.LoginRequest;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.Map;

@RestController
@RequestMapping("/auth")
//@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Value("${jwt.expirationMs}")
    private long jwtExp;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req){

        if("user".equals(req.username) && "password".equals(req.password)){

            String token = Jwts.builder()
                    .setSubject(req.username)
                    .setIssuedAt(new Date())
                    .setExpiration(new Date(System.currentTimeMillis() + jwtExp))
                    .signWith(SignatureAlgorithm.HS256, jwtSecret.getBytes())
                    .compact();

            return ResponseEntity.ok(Map.of("token", token));

        } else {
            return ResponseEntity.status(401)
                    .body(Map.of("error", "Credenciales invalidas"));
        }
    }
}

