package com.digitall.repository;

import com.digitall.model.RefreshToken;
import com.digitall.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.Optional;

/**
 * Refresh Token Repository
 * ========================
 * Data access for RefreshToken entity.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {

    /**
     * Find valid (non-expired, non-revoked) refresh token
     */
    Optional<RefreshToken> findByTokenAndRevokedFalse(String token);

    /**
     * Find refresh token by token string
     */
    Optional<RefreshToken> findByToken(String token);

    /**
     * Delete all refresh tokens for a user
     */
    void deleteByUser(User user);

    /**
     * Delete all expired refresh tokens
     * Used for cleanup jobs
     */
    @Modifying
    @Query("DELETE FROM RefreshToken rt WHERE rt.expiryDate < :now")
    void deleteExpiredTokens(LocalDateTime now);

    /**
     * Revoke all refresh tokens for a user
     */
    @Modifying
    @Query("UPDATE RefreshToken rt SET rt.revoked = true, rt.revokedAt = :now WHERE rt.user = :user AND rt.revoked = false")
    void revokeAllUserTokens(User user, LocalDateTime now);
}
