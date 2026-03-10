package com.example.demo.dto;


public class OrderRequest {
    private double totalAmount;
    private Long userId;
    
	public double getTotalAmount() {
		return totalAmount;
	}
	public void setTotalAmount(double totalAmount) {
		this.totalAmount = totalAmount;
	}
	public Long getUserId() {
		return userId;
	}
	public void setUserId(Long userId) {
		this.userId = userId;
	}

    // getters & setters
}

