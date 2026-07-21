package com.campusshare.controller;
import com.campusshare.dto.BorrowRequestDTO;
import com.campusshare.dto.BorrowRequestResponseDTO;
import com.campusshare.service.BorrowRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/requests")
@RequiredArgsConstructor
public class BorrowRequestController {


    private final BorrowRequestService borrowRequestService;



    // Create Borrow Request
    @PostMapping
    public ResponseEntity<BorrowRequestResponseDTO> createRequest(
            @RequestBody BorrowRequestDTO dto,
            Authentication authentication) {


        String email = authentication.getName();


        return ResponseEntity.ok(
                borrowRequestService.createRequest(dto, email)
        );

    }

    // View requests sent by logged-in user
    @GetMapping("/my")
    public ResponseEntity<List<BorrowRequestResponseDTO>> getMyRequests(
            Authentication authentication) {


        String email = authentication.getName();


        return ResponseEntity.ok(
                borrowRequestService.getMyRequests(email)
        );

    }

    @GetMapping("/received")
public ResponseEntity<List<BorrowRequestResponseDTO>> getReceivedRequests(
        Authentication authentication) {

    String email = authentication.getName();

    return ResponseEntity.ok(
            borrowRequestService.getReceivedRequests(email)
    );

}

    // View all requests
    @GetMapping
    public ResponseEntity<List<BorrowRequestResponseDTO>> getAllRequests() {


        return ResponseEntity.ok(
                borrowRequestService.getAllRequests()
        );

    }

    // Accept Request
    @PutMapping("/{id}/accept")
    public ResponseEntity<BorrowRequestResponseDTO> acceptRequest(
            @PathVariable Long id) {


        return ResponseEntity.ok(
                borrowRequestService.acceptRequest(id)
        );

    }

    // Reject Request
    @PutMapping("/{id}/reject")
    public ResponseEntity<BorrowRequestResponseDTO> rejectRequest(
            @PathVariable Long id) {


        return ResponseEntity.ok(
                borrowRequestService.rejectRequest(id)
        );

    }
    @PutMapping("/{id}/return")
public ResponseEntity<BorrowRequestResponseDTO> returnItem(
        @PathVariable Long id) {
    return ResponseEntity.ok(
            borrowRequestService.returnItem(id)
    );
}
// View borrow history of logged-in user
@GetMapping("/history")
public ResponseEntity<List<BorrowRequestResponseDTO>> getBorrowHistory(
        Authentication authentication) {

    String email = authentication.getName();

    return ResponseEntity.ok(
            borrowRequestService.getBorrowHistory(email)
    );
}
}
