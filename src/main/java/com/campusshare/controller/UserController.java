package com.campusshare.controller;

import com.campusshare.dto.ProfileResponse;
import com.campusshare.security.JwtService;
import com.campusshare.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    @GetMapping("/profile")
    public ResponseEntity<ProfileResponse> getProfile(
            @RequestHeader("Authorization") String authHeader) {

        String token = authHeader.substring(7);

       String email = jwtService.extractUsername(token);

        return ResponseEntity.ok(userService.getProfile(email));
    }

}