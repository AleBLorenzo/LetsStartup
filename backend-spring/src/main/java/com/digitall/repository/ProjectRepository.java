package com.digitall.repository;

import com.digitall.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Project Repository
 * ==================
 * Data access layer for Project entity.
 * 
 * @author DigitAll
 */
@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    /**
     * Find projects by client
     */
    List<Project> findByClientId(Long clientId);

    /**
     * Find projects by status
     */
    List<Project> findByStatus(String status);

    /**
     * Count projects by status
     */
    @Query("SELECT p.status, COUNT(p) FROM Project p GROUP BY p.status")
    List<Object[]> countByStatus();
}
