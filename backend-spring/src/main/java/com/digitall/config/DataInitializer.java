package com.digitall.config;

import com.digitall.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Data Initializer
 * ================
 * Initializes default data on application startup.
 * 
 * @author DigitAll - Let's Startup Together (Erasmus+)
 * @version 1.0.0
 */
@Configuration
@RequiredArgsConstructor
@Slf4j
public class DataInitializer {

    private final AuthService authService;

    /**
     * Initialize default admin user
     * 
     * Default credentials:
     * - Username: admin
     * - Password: Admin@123!
     * 
     * IMPORTANT: Change this password immediately in production!
     */
    @Bean
    public CommandLineRunner initData() {
        return args -> {
            log.info("Initializing default data...");
            
            // Create default admin user
            try {
                authService.createAdminUser(
                    "admin",
                    "admin@digitallcanarias.com",
                    "Admin@123!"
                );
                log.info("Default admin user created: admin / Admin@123!");
                log.warn("⚠️  CHANGE THIS PASSWORD IMMEDIATELY IN PRODUCTION!");
            } catch (Exception e) {
                log.info("Admin user already exists, skipping creation");
            }
            
            log.info("Data initialization complete.");
        };
    }
}
