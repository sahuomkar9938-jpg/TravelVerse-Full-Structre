package com.travelverse.dto;
import lombok.*;
@Data @AllArgsConstructor @Builder
public class AuthResponse {
    private String token;
    private Long userId;
    private String fullName;
    private String email;
    private String role;
    private String message;
}
