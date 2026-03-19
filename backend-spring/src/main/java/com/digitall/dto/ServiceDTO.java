package com.digitall.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Service DTO
 * ===========
 * Data Transfer Object for Service entity.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ServiceDTO {

    private Long id;

    @NotBlank(message = "Name is required")
    private String name;
    
    private String nameEn;
    
    private String description;
    
    private String descriptionEn;
    
    private String shortDescription;
    
    private String shortDescriptionEn;
    
    private Double price;
    
    private String priceType;
    
    private Integer durationDays;
    
    private String icon;
    
    private String features;
    
    private Boolean active;
    
    private Integer sortOrder;

    private String createdAt;

    private String updatedAt;
}
