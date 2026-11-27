package com.bandage.ecommerce.user;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record StoreSignupRequest(
    @NotBlank(message = "Store name is required.")
    @Size(min = 3, max = 160, message = "Store name must be between 3 and 160 characters.")
    String name,

    @NotBlank(message = "Store phone is required.")
    String phone,

    @NotBlank(message = "Tax ID is required.")
    @Pattern(regexp = "^T\\d{4}V\\d{6}$", message = "Tax ID must match TXXXXVXXXXXX.")
    String tax_no,

    @NotBlank(message = "Bank account is required.")
    String bank_account
) {
}
