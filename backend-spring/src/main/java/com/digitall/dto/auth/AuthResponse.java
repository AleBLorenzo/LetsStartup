package com.digitall.dto.auth;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Set;

/**
 * Auth Response DTO
 * ==================
 * DTO for authentication responses containing tokens and user info.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {

    /**
     * JWT access token
     * Short-lived (15 minutes by default)
     */
    private String accessToken;

    /**
     * JWT refresh token
     * Long-lived (7 days by default)
     * Used to obtain new access tokens
     */
    private String refreshToken;

    /**
     * Token type (Bearer)
     */
    @Builder.Default
    private String tokenType = "Bearer";

    /**
     * Access token expiration in seconds
     */
    private Long expiresIn;

    /**
     * User information
     */
    private UserInfo user;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserInfo {
        private Long id;
        private String username;
        private String email;
        private String firstName;
        private String lastName;
        private Set<String> roles;
    }
}
