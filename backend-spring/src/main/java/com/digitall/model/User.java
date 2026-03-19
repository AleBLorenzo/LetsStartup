package com.digitall.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

/**
 * User Entity
 * ===========
 * Represents an authenticated user in the system.
 * Users have roles (ADMIN, USER) for authorization.
 * 
 * Security:
 * - Passwords are stored as BCrypt hashes (never plaintext)
 * - BCrypt cost factor is 12 (OWASP recommended)
 * 
 * @author DigitAll - Let's Startup Together (Erasmus+)
 * @version 1.0.0
 */
@Entity
@Table(name = "users")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    /**
     * BCrypt hashed password
     * NEVER store plaintext passwords
     */
    @Column(nullable = false)
    private String password;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    /**
     * User roles for authorization
     * ADMIN: Full access to all endpoints
     * USER: Limited access to non-sensitive endpoints
     */
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "user_roles", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "role")
    @Builder.Default
    private Set<String> roles = new HashSet<>();

    /**
     * Account status
     * ACTIVE: Normal access
     * LOCKED: Account temporarily locked due to failed attempts
     * DISABLED: Account manually disabled
     */
    @Builder.Default
    @Column(nullable = false)
    private String status = "ACTIVE";

    /**
     * Count of failed login attempts
     * Used for account lockout protection
     */
    @Builder.Default
    @Column(name = "failed_attempts")
    private Integer failedAttempts = 0;

    /**
     * Timestamp when account will be unlocked
     * NULL if account is not locked
     */
    @Column(name = "lock_time")
    private LocalDateTime lockTime;

    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "last_login")
    private LocalDateTime lastLogin;

    @Builder.Default
    @Column(name = "enabled")
    private Boolean enabled = true;

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }

    /**
     * Check if account is locked
     */
    public boolean isAccountLocked() {
        if (lockTime == null) {
            return false;
        }
        return LocalDateTime.now().isBefore(lockTime);
    }

    /**
     * Increment failed login attempts and potentially lock account
     */
    public void incrementFailedAttempts() {
        this.failedAttempts++;
        if (this.failedAttempts >= 5) {
            // Lock account for 15 minutes
            this.lockTime = LocalDateTime.now().plusMinutes(15);
            this.status = "LOCKED";
        }
    }

    /**
     * Reset failed attempts after successful login
     */
    public void resetFailedAttempts() {
        this.failedAttempts = 0;
        this.lockTime = null;
        this.status = "ACTIVE";
    }

    /**
     * Check if user has a specific role
     */
    public boolean hasRole(String role) {
        return roles.contains(role);
    }
}
