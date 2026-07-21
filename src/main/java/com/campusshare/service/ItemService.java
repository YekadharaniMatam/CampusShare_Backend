package com.campusshare.service;

import com.campusshare.dto.ItemDTO;
import com.campusshare.dto.ItemResponseDTO;

import java.util.List;

public interface ItemService {

    ItemResponseDTO addItem(ItemDTO dto, String email);

    List<ItemResponseDTO> getAllItems();

    ItemResponseDTO getItem(Long id);

    ItemResponseDTO updateItem(Long id, ItemDTO dto);

    void deleteItem(Long id);
   List<ItemResponseDTO> searchItems(String keyword);

List<ItemResponseDTO> getItemsByCategory(String category);

List<ItemResponseDTO> getAvailableItems();
List<ItemResponseDTO> getMyItems(String email);
}