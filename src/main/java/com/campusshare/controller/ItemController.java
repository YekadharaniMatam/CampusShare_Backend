package com.campusshare.controller;

import com.campusshare.dto.ItemDTO;
import com.campusshare.dto.ItemResponseDTO;
import com.campusshare.service.ItemService;
import lombok.RequiredArgsConstructor;
import com.campusshare.security.JwtService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ItemController {

    private final ItemService itemService;
private final JwtService jwtService;

   @PostMapping
public ItemResponseDTO addItem(
        @RequestBody ItemDTO dto,
        @RequestHeader("Authorization") String authHeader) {

    String token = authHeader.substring(7);

    String email = jwtService.extractUsername(token);

    return itemService.addItem(dto, email);
}

    @GetMapping
    public List<ItemResponseDTO> getAllItems() {

        return itemService.getAllItems();
    }

    @GetMapping("/{id}")
    public ItemResponseDTO getItem(@PathVariable Long id) {

        return itemService.getItem(id);
    }

    @PutMapping("/{id}")
    public ItemResponseDTO updateItem(@PathVariable Long id,
                                      @RequestBody ItemDTO dto) {

        return itemService.updateItem(id, dto);
    }

    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable Long id) {

        itemService.deleteItem(id);
    }
    @GetMapping("/search")
public ResponseEntity<List<ItemResponseDTO>> searchItems(
        @RequestParam String keyword) {

    return ResponseEntity.ok(itemService.searchItems(keyword));
}

@GetMapping("/category/{category}")
public ResponseEntity<List<ItemResponseDTO>> getByCategory(
        @PathVariable String category) {

    return ResponseEntity.ok(itemService.getItemsByCategory(category));
}

@GetMapping("/available")
public ResponseEntity<List<ItemResponseDTO>> getAvailableItems() {

    return ResponseEntity.ok(itemService.getAvailableItems());
}
@GetMapping("/my")
public ResponseEntity<List<ItemResponseDTO>> getMyItems(
        @RequestHeader("Authorization") String authHeader) {

    String token = authHeader.substring(7);

    String email = jwtService.extractUsername(token);

    return ResponseEntity.ok(itemService.getMyItems(email));
}
}