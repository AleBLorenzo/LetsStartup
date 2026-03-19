package com.digitall.service;

import com.digitall.dto.auth.*;
import com.digitall.model.RefreshToken;
import com.digitall.model.User;
import com.digitall.repository.RefreshTokenRepository;
import com.digitall.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

/**
 * Authentication Service
 * ======================
 * Handles user authentication, registration, and token management.
 * 
 * Security:
 * - BCrypt password hashing (cost factor 12)
 * - Account lockout after 5 failed attempts
 * - Refresh token rotation
 * 
 * @author DigitAll - Let's Startup Together (Erasmus+)
 * @version 1.0.0
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    /**
     * Authenticate user and return tokens
     */
    @Transactional
    public AuthResponse login(LoginRequest request, String ipAddress, String userAgent) {
        log.info("Login attempt for user: {}", request.getUsername());
        
        // Find user
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new BadCredentialsException("Invalid username or password"));

        // Check if account is locked
        if (user.isAccountLocked()) {
            log.warn("Login attempt for locked account: {}", request.getUsername());
            throw new LockedException("Account is temporarily locked. Please try again later.");
        }

        // Verify password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            user.incrementFailedAttempts();
            userRepository.save(user);
            log.warn("Failed login attempt for user: {}", request.getUsername());
            throw new BadCredentialsException("Invalid username or password");
        }

        // Check if account is enabled
        if (!user.getEnabled()) {
            log.warn("Login attempt for disabled account: {}", request.getUsername());
            throw new BadCredentialsException("Account is disabled");
        }

        // Reset failed attempts on successful login
        user.resetFailedAttempts();
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);

        // Generate tokens
        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = createRefreshToken(user, ipAddress, userAgent);

        log.info("User logged in successfully: {}", request.getUsername());

        return buildAuthResponse(user, accessToken, refreshToken);
    }

    /**
     * Register new user
     */
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        log.info("Registration attempt for username: {}", request.getUsername());

        // Check if username exists
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        // Check if email exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        // Create new user
        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .roles(Set.of("ROLE_USER"))
                .status("ACTIVE")
                .enabled(true)
                .failedAttempts(0)
                .build();

        user = userRepository.save(user);
        log.info("User registered successfully: {}", request.getUsername());

        // Generate tokens
        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = createRefreshToken(user, null, null);

        return buildAuthResponse(user, accessToken, refreshToken);
    }

    /**
     * Refresh access token using refresh token
     */
    @Transactional
    public AuthResponse refreshToken(String refreshTokenValue) {
        // Find and validate refresh token
        RefreshToken refreshToken = refreshTokenRepository.findByTokenAndRevokedFalse(refreshTokenValue)
                .orElseThrow(() -> new BadCredentialsException("Invalid refresh token"));

        if (!refreshToken.isValid()) {
            throw new BadCredentialsException("Refresh token has expired or been revoked");
        }

        User user = refreshToken.getUser();

        // Revoke old refresh token (one-time use)
        refreshToken.revoke();
        refreshTokenRepository.save(refreshToken);

        // Generate new tokens
        String newAccessToken = jwtService.generateAccessToken(user);
        String newRefreshToken = createRefreshToken(user, refreshToken.getCreatedByIp(), refreshToken.getUserAgent());

        log.info("Token refreshed for user: {}", user.getUsername());

        return buildAuthResponse(user, newAccessToken, newRefreshToken);
    }

    /**
     * Logout user by revoking refresh token
     */
    @Transactional
    public void logout(String refreshToken) {
        refreshTokenRepository.findByToken(refreshToken)
                .ifPresent(token -> {
                    token.revoke();
                    refreshTokenRepository.save(token);
                    log.info("User logged out: {}", token.getUser().getUsername());
                });
    }

    /**
     * Create new admin user (for initial setup)
     */
    @Transactional
    public User createAdminUser(String username, String email, String password) {
        if (userRepository.existsByUsername(username)) {
            log.warn("Admin user already exists: {}", username);
            return null;
        }

        User admin = User.builder()
                .username(username)
                .email(email)
                .password(passwordEncoder.encode(password))
                .firstName("Admin")
                .lastName("User")
                .roles(Set.of("ROLE_ADMIN", "ROLE_USER"))
                .status("ACTIVE")
                .enabled(true)
                .failedAttempts(0)
                .build();

        return userRepository.save(admin);
    }

    /**
     * Create a refresh token for user
     */
    private String createRefreshToken(User user, String ipAddress, String userAgent) {
        // Revoke old refresh tokens for this user (optional - for single device)
        // refreshTokenRepository.revokeAllUserTokens(user, LocalDateTime.now());

        String tokenValue = UUID.randomUUID().toString();

        RefreshToken refreshToken = RefreshToken.builder()
                .token(tokenValue)
                .expiryDate(LocalDateTime.now().plusNanos(jwtService.getRefreshTokenExpiration() * 1_000_000))
                .user(user)
                .createdByIp(ipAddress)
                .userAgent(userAgent)
                .revoked(false)
                .build();

        refreshTokenRepository.save(refreshToken);

        return tokenValue;
    }

    /**
     * Build auth response DTO
     */
    private AuthResponse buildAuthResponse(User user, String accessToken, String refreshToken) {
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(jwtService.getAccessTokenExpiration() / 1000)
                .user(AuthResponse.UserInfo.builder()
                        .id(user.getId())
                        .username(user.getUsername())
                        .email(user.getEmail())
                        .firstName(user.getFirstName())
                        .lastName(user.getLastName())
                        .roles(user.getRoles())
                        .build())
                .build();
    }
}
