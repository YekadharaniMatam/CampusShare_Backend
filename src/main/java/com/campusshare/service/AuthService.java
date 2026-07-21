package com.campusshare.service;

import com.campusshare.dto.LoginRequest;
import com.campusshare.dto.LoginResponse;
import com.campusshare.dto.RegisterRequest;

public interface AuthService {

    String register(RegisterRequest request);

    LoginResponse login(LoginRequest request);

}