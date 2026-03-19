package com.digitall.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * Service Entity
 * ================
 * Represents a digitalization service offered by DigitAll.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Entity
@Table(name = "services")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Service {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;
    
    @Column(name = "name_en")
    private String nameEn;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(name = "description_en", columnDefinition = "TEXT")
    private String descriptionEn;
    
    @Column(name = "short_description")
    private String shortDescription;
    
    @Column(name = "short_description_en")
    private String shortDescriptionEn;
    
    private Double price;
    
    @Builder.Default
    @Column(name = "price_type")
    private String priceType = "fixed"; // fixed, hourly, monthly, project
    
    @Column(name = "duration_days")
    private Integer durationDays;
    
    private String icon;
    
    @Column(columnDefinition = "TEXT")
    private String features; // JSON array stored as text
    
    @Builder.Default
    @Column(nullable = false)
    private Boolean active = true;
    
    @Builder.Default
    @Column(name = "sort_order")
    private Integer sortOrder = 0;

    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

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
}
