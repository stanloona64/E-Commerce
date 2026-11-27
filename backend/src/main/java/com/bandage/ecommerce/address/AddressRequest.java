package com.bandage.ecommerce.address;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AddressRequest(
    Long id,

    @NotBlank(message = "Address title is required.")
    @Size(max = 100, message = "Address title is too long.")
    String title,

    @NotBlank(message = "Name is required.")
    @Size(max = 100, message = "Name is too long.")
    String name,

    @NotBlank(message = "Surname is required.")
    @Size(max = 100, message = "Surname is too long.")
    String surname,

    @NotBlank(message = "Phone is required.")
    @Size(max = 32, message = "Phone is too long.")
    String phone,

    @NotBlank(message = "City is required.")
    @Size(max = 80, message = "City is too long.")
    String city,

    @NotBlank(message = "District is required.")
    @Size(max = 100, message = "District is too long.")
    String district,

    @NotBlank(message = "Neighborhood is required.")
    @Size(max = 120, message = "Neighborhood is too long.")
    String neighborhood,

    @NotBlank(message = "Address details are required.")
    @Size(max = 1000, message = "Address details are too long.")
    String address
) {
}
