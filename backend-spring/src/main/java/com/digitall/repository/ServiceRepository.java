package com.digitall.repository;

import com.digitall.model.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Service Repository
 * ===================
 * Data access layer for Service entity.
 * 
 * @author DigitAll
 */
@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {

    /**
     * Find all services ordered by sort order
     */
    List<Service> findAllByOrderBySortOrderAsc();

    /**
     * Find all active services ordered by sort order
     */
    List<Service> findByActiveTrueOrderBySortOrderAsc();

    /**
     * Find services by active status
     */
    List<Service> findByActive(Boolean active);

    /**
     * Count active services
     */
    long countByActiveTrue();

    /**
     * Calculate average price of active services
     */
    @Query("SELECT AVG(s.price) FROM Service s WHERE s.active = true AND s.price IS NOT NULL")
    Double averagePrice();
}
