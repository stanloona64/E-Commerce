package com.bandage.ecommerce.order;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(
    Long id,
    LocalDateTime order_date,
    BigDecimal price,
    String status,
    List<OrderProductResponse> products
) {
    public static OrderResponse from(CustomerOrder order) {
        return new OrderResponse(
            order.getId(),
            order.getOrderDate(),
            order.getPrice(),
            order.getStatus(),
            order.getProducts().stream().map(OrderProductResponse::from).toList()
        );
    }
}
