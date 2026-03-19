package com.digitall.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Client DTO
 * ==========
 * Data Transfer Object for Client entity.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClientDTO {

    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    private String email;

    private String phone;
    
    private String company;
    
    private String website;
    
    private String industry;
    
    private String employeeCount;
    
    private String notes;

    private String status;

    private String source;

    private String createdAt;

    private String updatedAt;
}
