package com.campusshare.service;

import com.campusshare.dto.LoginRequest;
import com.campusshare.dto.LoginResponse;
import com.campusshare.dto.RegisterRequest;
import com.campusshare.entity.User;
import com.campusshare.repository.UserRepository;
import com.campusshare.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    private final AuthenticationManager authenticationManager;

    @Override
    public String register(RegisterRequest request) {

        if(userRepository.existsByEmail(request.getEmail())){

            throw new RuntimeException("Email already exists");

        }

        User user = User.builder()

                .fullName(request.getFullName())

                .email(request.getEmail())

                .password(passwordEncoder.encode(request.getPassword()))

                .build();

        userRepository.save(user);

        return "User Registered Successfully";

    }

    @Override
    public LoginResponse login(LoginRequest request) {

        authenticationManager.authenticate(

                new UsernamePasswordAuthenticationToken(

                        request.getEmail(),

                        request.getPassword()

                )

        );

        User user = userRepository.findByEmail(request.getEmail())

                .orElseThrow(() -> new RuntimeException("User Not Found"));

        UserDetails userDetails =
                org.springframework.security.core.userdetails.User

                        .builder()

                        .username(user.getEmail())

                        .password(user.getPassword())

                        .authorities("USER")

                        .build();

        String token = jwtService.generateToken(userDetails);

        return new LoginResponse(

                token,

                user.getFullName(),

                user.getEmail()

        );

    }

}