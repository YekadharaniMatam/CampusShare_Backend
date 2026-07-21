package com.campusshare.repository;
import com.campusshare.entity.User;
import com.campusshare.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import com.campusshare.entity.Category;
import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {

    List<Item> findByTitleContainingIgnoreCase(String title);

    List<Item> findByCategory(Category category);

    List<Item> findByAvailableTrue();
    List<Item> findByOwner(User owner);
}