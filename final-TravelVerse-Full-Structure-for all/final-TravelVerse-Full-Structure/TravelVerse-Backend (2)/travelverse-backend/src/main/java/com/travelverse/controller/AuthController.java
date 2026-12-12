package com.travelverse.controller;

import com.travelverse.dto.ApiResponse;
import com.travelverse.dto.AuthResponse;
import com.travelverse.dto.LoginRequest;
import com.travelverse.dto.RegisterRequest;
import com.travelverse.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // ==========================
    // Register
    // ==========================
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(
            @Valid @RequestBody RegisterRequest req) {

        AuthResponse response = authService.register(req);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "User registered successfully",
                        response
                )
        );
    }

    // ==========================
    // User Login
    // ==========================
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody LoginRequest req) {

        AuthResponse response = authService.login(req);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Login successful",
                        response
                )
        );
    }

    // ==========================
    // Admin Login
    // ==========================
    @PostMapping("/admin/login")
    public ResponseEntity<ApiResponse<AuthResponse>> adminLogin(
            @Valid @RequestBody LoginRequest req) {

        AuthResponse response = authService.adminLogin(req);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Admin login successful",
                        response
                )
        );
    }
}