package com.example.demo.service;

import org.springframework.stereotype.Service;

import com.example.demo.repository.AdminRepository;
import com.example.demo.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final AdminRepository adminRepository;

    public AuthService(UserRepository userRepository,
                       AdminRepository adminRepository) {
        this.userRepository = userRepository;
        this.adminRepository = adminRepository;
    }

    public boolean login(String email, String password, String role) {

        if ("USER".equalsIgnoreCase(role)) {
            return userRepository.findByEmail(email)
                    .map(user -> user.getPassword().equals(password))
                    .orElse(false);
        }

        if ("ADMIN".equalsIgnoreCase(role)) {

            System.out.println("ADMIN LOGIN ATTEMPT: " + email);

            return adminRepository.findByEmail(email)
                .map(admin -> {
                    System.out.println("ADMIN FOUND IN DB");
                    return admin.getPassword().equals(password);
                })
                .orElseGet(() -> {
                    System.out.println("ADMIN NOT FOUND IN DB");
                    return false;
                });
        }

        return false;
    }
}
