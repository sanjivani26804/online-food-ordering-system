package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.demo.model.Order;
import com.example.demo.model.OrderItem;
import com.example.demo.service.OrderService;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // ================= USER: PLACE ORDER =================
    @PostMapping
    public Order placeOrder(@RequestBody Order order) {

        // 🔥 VERY IMPORTANT: link orderItems to order
        for (OrderItem item : order.getOrderItems()) {
            item.setOrder(order);
        }

        order.setStatus("PENDING"); // default status
        return orderService.saveOrder(order);
    }
    
    

    // ================= ADMIN: GET ALL ORDERS =================
    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    // ================= USER: GET USER ORDERS =================
    @GetMapping("/user/{userId}")
    public List<Order> getUserOrders(@PathVariable Long userId) {
        return orderService.getOrdersByUser(userId);
    }

    // ================= ADMIN: UPDATE ORDER STATUS =================
    @PutMapping("/{orderId}/status")
    public Order updateStatus(
            @PathVariable Long orderId,
            @RequestParam String status
    ) {
        return orderService.updateStatus(orderId, status);
    }
    
    @PutMapping("/{orderId}/cancel")
    public Order cancelOrder(@PathVariable Long orderId) {
        return orderService.cancelOrder(orderId);
    }

}
