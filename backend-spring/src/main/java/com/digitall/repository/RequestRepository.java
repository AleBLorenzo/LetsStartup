package com.digitall.repository;

import com.digitall.model.Request;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Request Repository
 * =================
 * Data access layer for Request entity.
 * 
 * @author DigitAll
 */
@Repository
public interface RequestRepository extends JpaRepository<Request, Long> {

    /**
     * Find all requests ordered by creation date (newest first)
     */
    List<Request> findAllByOrderByCreatedAtDesc();

    /**
     * Find requests by status
     */
    List<Request> findByStatus(String status);

    /**
     * Count requests by status
     */
    long countByStatus(String status);

    /**
     * Find requests by priority
     */
    List<Request> findByPriority(String priority);

    /**
     * Count requests by priority
     */
    long countByPriority(String priority);

    /**
     * Find requests by client
     */
    List<Request> findByClientId(Long clientId);

    /**
     * Find top N recent requests
     */
    List<Request> findTop10ByOrderByCreatedAtDesc();

    /**
     * Search requests by subject, message, or client info
     */
    @Query("SELECT r FROM Request r WHERE " +
           "LOWER(r.subject) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(r.message) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<Request> searchRequests(String search);

    /**
     * Count requests by status
     */
    @Query("SELECT r.status, COUNT(r) FROM Request r GROUP BY r.status")
    List<Object[]> countByStatusGroup();

    /**
     * Count requests by priority
     */
    @Query("SELECT r.priority, COUNT(r) FROM Request r GROUP BY r.priority")
    List<Object[]> countByPriorityGroup();

    /**
     * Find recent requests with client and service info
     */
    @Query("SELECT r FROM Request r LEFT JOIN FETCH r.client LEFT JOIN FETCH r.service ORDER BY r.createdAt DESC")
    List<Request> findRecentWithRelations();
}
