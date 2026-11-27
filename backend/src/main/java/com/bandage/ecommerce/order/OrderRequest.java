package com.bandage.ecommerce.order;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderRequest(
    @NotNull(message = "Address id is required.")
    Long address_id,

    @NotNull(message = "Order date is required.")
    LocalDateTime order_date,

    @NotNull(message = "Saved payment method is required.")
    Long payment_card_id,

    @NotNull(message = "Order price is required.")
    @DecimalMin(value = "0.01", message = "Order price must be greater than zero.")
    @DecimalMax(value = "9999999999.99", message = "Order price is too large.")
    BigDecimal price,

    @NotNull(message = "Order products are required.")
    @Size(min = 1, message = "An order must contain at least one product.")
    List<@Valid OrderProductRequest> products
) {
}
