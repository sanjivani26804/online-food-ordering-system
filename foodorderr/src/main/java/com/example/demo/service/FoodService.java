package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.model.Food;
import com.example.demo.repository.FoodRepository;

@Service
public class FoodService {

    private final FoodRepository foodRepo;

    public FoodService(FoodRepository foodRepo) {
        this.foodRepo = foodRepo;
    }

    public List<Food> getAllFood() {
        return foodRepo.findAll();
    }

    public Food addFood(Food food) {
        return foodRepo.save(food);
    }

    public void deleteFood(Long id) {
        foodRepo.deleteById(id);
    }
}
