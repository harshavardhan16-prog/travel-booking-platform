package com.travulaa.adapter.in.rest.controller;

import com.travulaa.adapter.in.rest.dto.request.LoginRequest;
import com.travulaa.adapter.in.rest.dto.request.SignupRequest;
import com.travulaa.adapter.in.rest.dto.response.ApiResponse;
import com.travulaa.adapter.in.rest.dto.response.AuthResponse;
import com.travulaa.application.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

/**
 * Authentication Controller
 * Handles user authentication endpoints
 */
@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "User authentication endpoints")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signup")
    @Operation(summary = "Register new user", description = "Create a new user account")
    public ResponseEntity<ApiResponse<AuthResponse>> signup(@Valid @RequestBody SignupRequest request) {
        log.info("Signup request received for email: {}", request.getEmail());
        
        AuthResponse response = authService.signup(request);
        
        ApiResponse<AuthResponse> apiResponse = ApiResponse.<AuthResponse>builder()
                .status("success")
                .message("User registered successfully")
                .data(response)
                .timestamp(LocalDateTime.now())
                .build();
        
        return ResponseEntity.status(HttpStatus.CREATED).body(apiResponse);
    }

    @PostMapping("/login")
    @Operation(summary = "User login", description = "Authenticate user and return JWT token")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        log.info("Login request received for email: {}", request.getEmail());
        
        AuthResponse response = authService.login(request);
        
        ApiResponse<AuthResponse> apiResponse = ApiResponse.<AuthResponse>builder()
                .status("success")
                .message("Login successful")
                .data(response)
                .timestamp(LocalDateTime.now())
                .build();
        
        return ResponseEntity.ok(apiResponse);
    }
}

