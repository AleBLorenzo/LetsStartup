package com.digitall.repository;

import com.digitall.model.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * Client Repository
 * ==================
 * Data access layer for Client entity.
 * 
 * @author DigitAll
 */
@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {

    /**
     * Find all clients ordered by creation date (newest first)
     */
    List<Client> findAllByOrderByCreatedAtDesc();

    /**
     * Find client by email
     */
    Optional<Client> findByEmail(String email);

    /**
     * Find clients by status
     */
    List<Client> findByStatus(String status);

    /**
     * Search clients by name, email, or company
     */
    @Query("SELECT c FROM Client c WHERE " +
           "LOWER(c.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(c.email) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(c.company) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<Client> searchClients(String search);

    /**
     * Count clients by status
     */
    @Query("SELECT c.status, COUNT(c) FROM Client c GROUP BY c.status")
    List<Object[]> countByStatus();

    /**
     * Check if email exists
     */
    boolean existsByEmail(String email);
}
