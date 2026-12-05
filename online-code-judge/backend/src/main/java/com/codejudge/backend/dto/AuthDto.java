package com.codejudge.backend.dto;

import lombok.Data;

public class AuthDto {

    @Data
    public static class RegisterRequest {
        private String username;
        private String email;
        private String password;
    }

    @Data
    public static class LoginRequest {
        private String username;
        private String password;
    }

    @Data
    public static class AuthResponse {
        private Long id;
        private String token;
        private String username;
        private String role;

        public AuthResponse(Long id, String token, String username, String role) {
            this.id = id;
            this.token = token;
            this.username = username;
            this.role = role;
        }
    }
}
