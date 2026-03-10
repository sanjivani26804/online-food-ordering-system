package com.example.demo.repository;

import com.example.demo.model.Offer;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface OfferRepository extends JpaRepository<Offer, Long> {

	List<Offer> findAll();
}