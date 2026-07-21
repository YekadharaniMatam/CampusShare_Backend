package com.campusshare.service;

import com.campusshare.dto.ItemDTO;
import com.campusshare.dto.ItemResponseDTO;
import com.campusshare.entity.Item;
import com.campusshare.entity.User;
import com.campusshare.repository.ItemRepository;
import com.campusshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.campusshare.entity.Category;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ItemServiceImpl implements ItemService {

    private final ItemRepository itemRepository;
    private final UserRepository userRepository;

    @Override
    public ItemResponseDTO addItem(ItemDTO dto, String email) {

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Item item = Item.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .category(dto.getCategory())
                .condition(dto.getCondition())
                .owner(owner)
                .available(true)
                .build();

        Item savedItem = itemRepository.save(item);

        return convertToDTO(savedItem);
    }

    @Override
    public List<ItemResponseDTO> getAllItems() {

        return itemRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    @Override
    public ItemResponseDTO getItem(Long id) {

        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        return convertToDTO(item);
    }

    @Override
    public ItemResponseDTO updateItem(Long id, ItemDTO dto) {

        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        item.setTitle(dto.getTitle());
        item.setDescription(dto.getDescription());
        item.setCategory(dto.getCategory());
        item.setCondition(dto.getCondition());

        Item updatedItem = itemRepository.save(item);

        return convertToDTO(updatedItem);
    }

    @Override
    public void deleteItem(Long id) {

        itemRepository.deleteById(id);
    }

    // -------------------- NEW METHODS --------------------

    @Override
    public List<ItemResponseDTO> searchItems(String keyword) {

        return itemRepository.findByTitleContainingIgnoreCase(keyword)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

   @Override
public List<ItemResponseDTO> getItemsByCategory(String category) {

    Category itemCategory = Category.valueOf(category.toUpperCase());

    return itemRepository.findByCategory(itemCategory)
            .stream()
            .map(this::convertToDTO)
            .toList();
}
@Override
public List<ItemResponseDTO> getMyItems(String email) {

    User owner = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    return itemRepository.findByOwner(owner)
            .stream()
            .map(this::convertToDTO)
            .toList();
}

    @Override
    public List<ItemResponseDTO> getAvailableItems() {

        return itemRepository.findByAvailableTrue()
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // ----------------------------------------------------

    private ItemResponseDTO convertToDTO(Item item) {

        return ItemResponseDTO.builder()
                .id(item.getId())
                .title(item.getTitle())
                .description(item.getDescription())
                .category(item.getCategory())
                .condition(item.getCondition())
                .available(item.isAvailable())
                .ownerName(item.getOwner().getFullName())
                .ownerEmail(item.getOwner().getEmail())
                .createdAt(item.getCreatedAt())
                .build();
    }
}