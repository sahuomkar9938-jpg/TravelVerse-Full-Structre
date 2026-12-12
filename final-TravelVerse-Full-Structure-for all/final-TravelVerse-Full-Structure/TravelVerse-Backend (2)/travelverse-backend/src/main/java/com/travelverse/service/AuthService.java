package com.travelverse.service;

import com.travelverse.dto.AuthResponse;
import com.travelverse.dto.LoginRequest;
import com.travelverse.dto.RegisterRequest;
import com.travelverse.entity.User;
import com.travelverse.repository.UserRepository;
import com.travelverse.security.JwtUtils;
import com.travelverse.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    // ==========================
    // Register
    // ==========================
    public AuthResponse register(RegisterRequest req) {

        if (userRepository.existsByEmail(req.getEmail())) {
            throw new IllegalArgumentException("Email already in use");
        }

        User user = User.builder()
                .fullName(req.getFullName())
                .email(req.getEmail().toLowerCase().trim())
                .password(passwordEncoder.encode(req.getPassword()))
                .role(User.Role.USER)
                .build();

        userRepository.save(user);

        String token = jwtUtils.generateTokenFromEmail(
                user.getEmail(),
                user.getId(),
                user.getRole().name()
        );

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .message("Registration successful")
                .build();
    }

    // ==========================
    // User Login
    // ==========================
    public AuthResponse login(LoginRequest req) {

        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        req.getEmail().toLowerCase().trim(),
                        req.getPassword()
                )
        );

        UserDetailsImpl principal = (UserDetailsImpl) auth.getPrincipal();

        User user = userRepository
                .findByEmail(principal.getEmail())
                .orElseThrow();

        String token = jwtUtils.generateToken(auth);

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .message("Login successful")
                .build();
    }

    // ==========================
    // Admin Login
    // ==========================
    public AuthResponse adminLogin(LoginRequest req) {

        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        req.getEmail().toLowerCase().trim(),
                        req.getPassword()
                )
        );

        UserDetailsImpl principal = (UserDetailsImpl) auth.getPrincipal();

        User user = userRepository
                .findByEmail(principal.getEmail())
                .orElseThrow();

        // Allow only ADMIN
        if (user.getRole() != User.Role.ADMIN) {
            throw new IllegalArgumentException(
                    "Only administrators can login here."
            );
        }

        String token = jwtUtils.generateToken(auth);

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .message("Admin login successful")
                .build();
    }
}