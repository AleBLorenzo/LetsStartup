package com.digitall.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * Refresh Token Entity
 * ====================
 * Represents a refresh token for JWT authentication.
 * Refresh tokens are used to obtain new access tokens without re-login.
 * 
 * Security:
 * - One-time use (rotated after each use)
 * - Stored in database for validation
 * - Linked to specific user
 * - Has expiration time
 * 
 * @author DigitAll - Let's Startup Together (Erasmus+)
 * @version 1.0.0
 */
@Entity
@Table(name = "refresh_tokens")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RefreshToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * The actual refresh token value
     * This is what the client stores and sends to refresh access tokens
     */
    @Column(nullable = false, unique = true)
    private String token;

    /**
     * Token expiration date
     * Default: 7 days from creation
     */
    @Column(name = "expiry_date", nullable = false)
    private LocalDateTime expiryDate;

    /**
     * The user this token belongs to
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /**
     * IP address where the token was created
     * Used for basic anomaly detection
     */
    @Column(name = "created_by_ip")
    private String createdByIp;

    /**
     * User agent string for the device
     */
    @Column(name = "user_agent")
    private String userAgent;

    /**
     * Whether this token has been revoked
     * Revoked tokens cannot be used to refresh access tokens
     */
    @Builder.Default
    @Column(name = "revoked")
    private Boolean revoked = false;

    /**
     * Date when the token was revoked
     */
    @Column(name = "revoked_at")
    private LocalDateTime revokedAt;

    /**
     * Check if token is expired
     */
    public boolean isExpired() {
        return LocalDateTime.now().isAfter(expiryDate);
    }

    /**
     * Check if token is valid (not expired and not revoked)
     */
    public boolean isValid() {
        return !revoked && !isExpired();
    }

    /**
     * Revoke this token
     */
    public void revoke() {
        this.revoked = true;
        this.revokedAt = LocalDateTime.now();
    }

    @PrePersist
    protected void onCreate() {
        if (expiryDate == null) {
            expiryDate = LocalDateTime.now().plusDays(7);
        }
    }
}
