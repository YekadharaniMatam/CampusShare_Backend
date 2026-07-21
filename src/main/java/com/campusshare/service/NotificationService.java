package com.campusshare.service;

import com.campusshare.dto.NotificationResponseDTO;

import java.util.List;

public interface NotificationService {

    List<NotificationResponseDTO> getNotifications(String email);

}