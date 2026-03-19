package com.digitall;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * DigitAll Backend Application
 * =============================
 * Main entry point for the Spring Boot application.
 * This application provides a REST API for the DigitAll digitalization agency.
 * 
 * @author DigitAll - Let's Startup Together (Erasmus+)
 * @version 1.0.0
 */
@SpringBootApplication
public class DigitAllApplication {

    public static void main(String[] args) {
        System.out.println("""
        
        ╔═══════════════════════════════════════════════════════════════╗
        ║                                                               ║
        ║   ██████╗  ██████╗  ██████╗ ███╗   ███╗███████╗████████╗    ║
        ║   ██╔══██╗██╔═══██╗██╔═══██╗████╗ ████║██╔════╝╚══██╔══╝    ║
        ║   ██████╔╝██║   ██║██║   ██║██╔████╔██║█████╗       ██║       ║
        ║   ██╔═══╝ ██║   ██║██║   ██║██║╚██╔╝██║██╔══╝       ██║       ║
        ║   ██║     ╚██████╔╝╚██████╔╝██║ ╚═╝ ██║███████╗     ██║       ║
        ║   ╚═╝      ╚═════╝  ╚═════╝ ╚═╝     ╚═╝╚══════╝     ╚═╝       ║
        ║                                                               ║
        ║   ██████╗ ██████╗ ███╗   ███╗██████╗ ██╗     ███████╗       ║
        ║  ██╔════╝██╔═══██╗████╗ ████║██╔══██╗██║     ██╔════╝       ║
        ║  ██║     ██║   ██║██╔████╔██║██████╔╝██║     █████╗         ║
        ║  ██║     ██║   ██║██║╚██╔╝██║██╔═══╝ ██║     ██╔══╝         ║
        ║  ╚██████╗╚██████╔╝██║ ╚═╝ ██║██║     ███████╗███████╗       ║
        ║   ╚═════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝     ╚══════╝╚══════╝       ║
        ║                                                               ║
        ╚═══════════════════════════════════════════════════════════════╝
        
        🚀 DigitAll Backend starting...
        """);
        
        SpringApplication.run(DigitAllApplication.class, args);
        
        System.out.println("""
        
        ✅ DigitAll API Server started successfully!
        
        📍 Server running at: http://localhost:8080
        📚 API endpoints:
           ├── GET    /api/health          - Health check
           ├── GET    /api/clients         - List all clients
           ├── POST   /api/clients         - Create new client
           ├── GET    /api/clients/{id}   - Get client by ID
           ├── PUT    /api/clients/{id}   - Update client
           ├── DELETE /api/clients/{id}    - Delete client
           ├── GET    /api/services        - List all services
           ├── POST   /api/services       - Create new service
           ├── GET    /api/services/{id}  - Get service by ID
           ├── PUT    /api/services/{id}  - Update service
           ├── DELETE /api/services/{id}  - Delete service
           ├── GET    /api/requests       - List all requests
           ├── POST   /api/requests       - Create new request
           ├── GET    /api/requests/{id}  - Get request by ID
           ├── PUT    /api/requests/{id}  - Update request
           ├── DELETE /api/requests/{id} - Delete request
           └── GET    /api/stats          - Dashboard statistics
        
        👨‍💼 Admin Panel: http://localhost:8080/admin
        
        ✨ Let's Startup Together - Erasmus+ Project
        """);
    }
}
