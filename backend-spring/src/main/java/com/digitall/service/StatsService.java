package com.digitall.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;

/**
 * Stats Service
 * ============
 * Business logic for dashboard statistics.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Service
@RequiredArgsConstructor
public class StatsService {

    private final ClientService clientService;
    private final RequestService requestService;
    private final ServiceService serviceService;

    /**
     * Get all dashboard statistics
     */
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new LinkedHashMap<>();
        
        // Client stats
        Map<String, Object> clientStats = new LinkedHashMap<>();
        clientStats.put("total", clientService.countClients());
        stats.put("clients", clientStats);
        
        // Service stats
        Map<String, Object> serviceStats = new LinkedHashMap<>();
        serviceStats.put("total", serviceService.countServices());
        serviceStats.put("active", serviceService.countActiveServices());
        serviceStats.put("averagePrice", serviceService.getAveragePrice());
        stats.put("services", serviceStats);
        
        // Request stats
        Map<String, Object> requestStats = new LinkedHashMap<>();
        requestStats.put("total", requestService.countRequests());
        requestStats.put("byStatus", getRequestsByStatus());
        requestStats.put("byPriority", getRequestsByPriority());
        stats.put("requests", requestStats);
        
        // Recent activity
        stats.put("recentRequests", requestService.getRecentRequests(10));
        
        return stats;
    }

    /**
     * Get request counts by status
     */
    private List<Map<String, Object>> getRequestsByStatus() {
        List<Map<String, Object>> result = new ArrayList<>();
        String[] statuses = {"pending", "reviewing", "quoted", "accepted", "rejected", "in_progress", "completed", "cancelled"};
        
        for (String status : statuses) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("status", status);
            item.put("count", requestService.countByStatus(status));
            result.add(item);
        }
        
        return result;
    }

    /**
     * Get request counts by priority
     */
    private List<Map<String, Object>> getRequestsByPriority() {
        List<Map<String, Object>> result = new ArrayList<>();
        String[] priorities = {"low", "normal", "high", "urgent"};
        
        for (String priority : priorities) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("priority", priority);
            item.put("count", requestService.countByPriority(priority));
            result.add(item);
        }
        
        return result;
    }
}
