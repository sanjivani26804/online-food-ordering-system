package com.example.demo.service;


import java.util.List;
import org.springframework.stereotype.Service;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepo;

    public UserService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public User register(User user) {
        return userRepo.save(user);
    }
    public User getUserById(Long id) {
        return userRepo.findById(id).orElseThrow(
            () -> new RuntimeException("User not found")
        );
    }

}

