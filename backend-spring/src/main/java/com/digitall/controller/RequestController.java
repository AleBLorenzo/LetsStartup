package com.digitall.controller;

import com.digitall.dto.ApiResponse;
import com.digitall.dto.RequestDTO;
import com.digitall.service.RequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Request Controller
 * ===================
 * REST endpoints for Request (service inquiries) operations.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/requests")
@RequiredArgsConstructor
public class RequestController {

    private final RequestService requestService;

    /**
     * Get all requests
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<RequestDTO>>> getAllRequests() {
        List<RequestDTO> requests = requestService.getAllRequests();
        return ResponseEntity.ok(ApiResponse.success(requests));
    }

    /**
     * Get request by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<RequestDTO>> getRequestById(@PathVariable Long id) {
        return requestService.getRequestById(id)
                .map(request -> ResponseEntity.ok(ApiResponse.success(request)))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Create new request
     */
    @PostMapping
    public ResponseEntity<ApiResponse<RequestDTO>> createRequest(@Valid @RequestBody RequestDTO dto) {
        RequestDTO created = requestService.createRequest(dto);
        return ResponseEntity.ok(ApiResponse.success(created, "Request created successfully"));
    }

    /**
     * Update request
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<RequestDTO>> updateRequest(
            @PathVariable Long id,
            @Valid @RequestBody RequestDTO dto) {
        return requestService.updateRequest(id, dto)
                .map(request -> ResponseEntity.ok(ApiResponse.success(request, "Request updated successfully")))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Delete request
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteRequest(@PathVariable Long id) {
        if (requestService.deleteRequest(id)) {
            return ResponseEntity.ok(ApiResponse.success(null, "Request deleted successfully"));
        }
        return ResponseEntity.notFound().build();
    }
}
