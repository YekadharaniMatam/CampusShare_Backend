package com.campusshare.service;

import com.campusshare.dto.ProfileResponse;

public interface UserService {

    ProfileResponse getProfile(String email);

}