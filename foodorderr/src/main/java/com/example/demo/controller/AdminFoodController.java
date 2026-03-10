package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.repository.FoodRepository;
import com.example.demo.model.Food;



@RestController
@RequestMapping("/api/admin/foods")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminFoodController {

    @Autowired
    private FoodRepository foodRepository;

    // ✅ GET ALL FOOD
    @GetMapping
    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }

    // ✅ ADD NEW FOOD
    @PostMapping
    public Food addFood(@RequestBody Food food) {
        return foodRepository.save(food);
    }

    // ✅ UPDATE FOOD
    @PutMapping("/{id}")
    public Food updateFood(@PathVariable Long id, @RequestBody Food food) {
        Food existing = new Food();
        existing.setName(food.getName());
        existing.setPrice(food.getPrice());
        existing.setImageUrl(food.getImageUrl());
        return foodRepository.save(existing);
    }

    // ✅ DELETE FOOD
    @DeleteMapping("/{id}")
    public void deleteFood(@PathVariable Long id) {
        foodRepository.deleteById(id);
    }
}
