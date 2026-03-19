package com.digitall.controller;

import com.digitall.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Health Controller
 * =================
 * Health check endpoint for monitoring.
 * This endpoint is public (no authentication required).
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api")
public class HealthController {

    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<ApiResponse<Map<String, Object>>> healthCheck() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("timestamp", LocalDateTime.now().toString());
        health.put("service", "DigitAll API");
        health.put("version", "1.0.0");
        
        return ResponseEntity.ok(ApiResponse.success(health, "Service is healthy"));
    }
}
