package com.digitall.controller;

import com.digitall.dto.ApiResponse;
import com.digitall.dto.ClientDTO;
import com.digitall.service.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Client Controller
 * ==================
 * REST endpoints for Client operations.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
public class ClientController {

    private final ClientService clientService;

    /**
     * Get all clients
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<ClientDTO>>> getAllClients() {
        List<ClientDTO> clients = clientService.getAllClients();
        return ResponseEntity.ok(ApiResponse.success(clients));
    }

    /**
     * Get client by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ClientDTO>> getClientById(@PathVariable Long id) {
        return clientService.getClientById(id)
                .map(client -> ResponseEntity.ok(ApiResponse.success(client)))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Create new client
     */
    @PostMapping
    public ResponseEntity<ApiResponse<ClientDTO>> createClient(@Valid @RequestBody ClientDTO dto) {
        ClientDTO created = clientService.createClient(dto);
        return ResponseEntity.ok(ApiResponse.success(created, "Client created successfully"));
    }

    /**
     * Update client
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ClientDTO>> updateClient(
            @PathVariable Long id,
            @Valid @RequestBody ClientDTO dto) {
        return clientService.updateClient(id, dto)
                .map(client -> ResponseEntity.ok(ApiResponse.success(client, "Client updated successfully")))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Delete client
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteClient(@PathVariable Long id) {
        if (clientService.deleteClient(id)) {
            return ResponseEntity.ok(ApiResponse.success(null, "Client deleted successfully"));
        }
        return ResponseEntity.notFound().build();
    }
}
