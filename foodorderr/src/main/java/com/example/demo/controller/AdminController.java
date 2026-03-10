package com.example.demo.controller;

import com.example.demo.model.Admin;
import com.example.demo.model.User;
import com.example.demo.model.Offer;

import com.example.demo.repository.AdminRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.OfferRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins="*")
public class AdminController {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OfferRepository offerRepository;


    // =========================
    // Admin Login
    // =========================

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String,String> data) {

        String email = data.get("email");
        String password = data.get("password");

        Optional<Admin> admin =
                adminRepository.findByEmailAndPassword(email,password);

        if(admin.isPresent()){
            return ResponseEntity.ok("ADMIN LOGIN SUCCESS");
        }

        return ResponseEntity.status(401).body("Invalid Credentials");
    }


    // =========================
    // Get All Users
    // =========================

    @GetMapping("/users")
    public List<User> getAllUsers(){

        return userRepository.findAll();

    }


    // =========================
    // Create Offer
    // =========================

    @PostMapping("/offers")
    public Offer createOffer(@RequestBody Offer offer){

        return offerRepository.save(offer);

    }


    // =========================
    // Get All Offers
    // =========================

    @GetMapping("/offers")
    public List<Offer> getOffers(){

        return offerRepository.findAll();

    }
    
    @DeleteMapping("/offers/{id}")
    public String deleteOffer(@PathVariable Long id){
    offerRepository.deleteById(id);
    return "Offer deleted";
    }
}