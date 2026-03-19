package com.digitall.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request DTO
 * ===========
 * Data Transfer Object for Request entity.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RequestDTO {

    private Long id;

    private Long clientId;
    
    private String clientName;
    
    private String clientCompany;
    
    private Long serviceId;
    
    private String serviceName;
    
    private String serviceIds;

    private String status;

    private String priority;

    @NotBlank(message = "Subject is required")
    private String subject;

    private String message;

    private Double budget;
    
    private String timeline;
    
    private String notes;
    
    private String assignedTo;

    private String createdAt;

    private String updatedAt;
}
