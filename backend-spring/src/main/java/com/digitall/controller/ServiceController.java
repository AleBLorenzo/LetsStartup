package com.digitall.controller;

import com.digitall.dto.ApiResponse;
import com.digitall.dto.ServiceDTO;
import com.digitall.service.ServiceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Service Controller
 * ===================
 * REST endpoints for Service (product catalog) operations.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServiceController {

    private final ServiceService serviceService;

    /**
     * Get all services (public)
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<ServiceDTO>>> getAllServices() {
        List<ServiceDTO> services = serviceService.getAllServices();
        return ResponseEntity.ok(ApiResponse.success(services));
    }

    /**
     * Get active services only (public)
     */
    @GetMapping("/active")
    public ResponseEntity<ApiResponse<List<ServiceDTO>>> getActiveServices() {
        List<ServiceDTO> services = serviceService.getActiveServices();
        return ResponseEntity.ok(ApiResponse.success(services));
    }

    /**
     * Get service by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ServiceDTO>> getServiceById(@PathVariable Long id) {
        return serviceService.getServiceById(id)
                .map(service -> ResponseEntity.ok(ApiResponse.success(service)))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Create new service (ADMIN only)
     */
    @PostMapping
    public ResponseEntity<ApiResponse<ServiceDTO>> createService(@Valid @RequestBody ServiceDTO dto) {
        ServiceDTO created = serviceService.createService(dto);
        return ResponseEntity.ok(ApiResponse.success(created, "Service created successfully"));
    }

    /**
     * Update service (ADMIN only)
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ServiceDTO>> updateService(
            @PathVariable Long id,
            @Valid @RequestBody ServiceDTO dto) {
        return serviceService.updateService(id, dto)
                .map(service -> ResponseEntity.ok(ApiResponse.success(service, "Service updated successfully")))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Delete service (ADMIN only)
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteService(@PathVariable Long id) {
        if (serviceService.deleteService(id)) {
            return ResponseEntity.ok(ApiResponse.success(null, "Service deleted successfully"));
        }
        return ResponseEntity.notFound().build();
    }
}
