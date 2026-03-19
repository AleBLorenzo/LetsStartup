package com.digitall.controller;

import com.digitall.dto.ApiResponse;
import com.digitall.service.StatsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Stats Controller
 * =================
 * REST endpoints for dashboard statistics.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatsController {

    private final StatsService statsService;

    /**
     * Get all dashboard statistics
     */
    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboardStats() {
        Map<String, Object> stats = statsService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success(stats));
    }
}
