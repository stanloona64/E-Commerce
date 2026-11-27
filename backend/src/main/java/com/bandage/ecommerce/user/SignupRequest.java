package com.bandage.ecommerce.user;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record SignupRequest(
    @NotBlank(message = "Name is required.")
    @Size(min = 3, max = 160, message = "Name must be between 3 and 160 characters.")
    String name,

    @NotBlank(message = "Email is required.")
    @Email(message = "Enter a valid email address.")
    @Size(max = 254, message = "Email is too long.")
    String email,

    @NotBlank(message = "Password is required.")
    @Size(min = 8, max = 128, message = "Password must be at least 8 characters.")
    @Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9\\s]).+$",
        message = "Password must include uppercase, lowercase, a number, and a special character."
    )
    String password,

    @NotNull(message = "Role is required.")
    @JsonProperty("role_id")
    Integer roleId,

    @Valid
    StoreSignupRequest store
) {
}
