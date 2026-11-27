package com.bandage.ecommerce.order;

public record OrderProductResponse(Long product_id, int count, String detail) {
    public static OrderProductResponse from(OrderProduct product) {
        return new OrderProductResponse(
            product.getProductId(),
            product.getCount(),
            product.getDetail()
        );
    }
}
