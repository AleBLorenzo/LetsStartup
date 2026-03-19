package com.digitall.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * Request Entity
 * ================
 * Represents a service request or quote inquiry from a client.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Entity
@Table(name = "requests")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Request {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "client_id")
    private Client client;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "service_id")
    private Service service;

    @Column(name = "service_ids", columnDefinition = "TEXT")
    private String serviceIds; // JSON array of service IDs

    @Builder.Default
    @Column(nullable = false)
    private String status = "pending"; // pending, reviewing, quoted, accepted, rejected, in_progress, completed, cancelled

    @Builder.Default
    @Column(nullable = false)
    private String priority = "normal"; // low, normal, high, urgent

    @Column(nullable = false)
    private String subject;

    @Column(columnDefinition = "TEXT")
    private String message;

    private Double budget;
    
    private String timeline;
    
    @Column(columnDefinition = "TEXT")
    private String notes;
    
    @Column(name = "assigned_to")
    private String assignedTo;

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
