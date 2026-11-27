package com.bandage.ecommerce.order;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record OrderProductRequest(
    @NotNull(message = "Product id is required.")
    @Min(value = 1, message = "Product id must be positive.")
    Long product_id,

    @Min(value = 1, message = "Product count must be at least one.")
    int count,

    @Size(max = 500, message = "Product detail is too long.")
    String detail
) {
}
