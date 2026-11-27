package com.bandage.ecommerce.card;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CardRequest(
    Long id,

    @NotBlank(message = "Card number is required.")
    @Pattern(regexp = "^[0-9]{12,19}$", message = "Enter a card number with 12 to 19 digits.")
    String card_no,

    @Min(value = 1, message = "Expiry month must be between 1 and 12.")
    @Max(value = 12, message = "Expiry month must be between 1 and 12.")
    int expire_month,

    @Min(value = 2020, message = "Expiry year is invalid.")
    @Max(value = 9999, message = "Expiry year is invalid.")
    int expire_year,

    @NotBlank(message = "Name on card is required.")
    @Size(max = 100, message = "Name on card is too long.")
    String name_on_card
) {
    public String cardNo() {
        return card_no;
    }

    public int expireMonth() {
        return expire_month;
    }

    public int expireYear() {
        return expire_year;
    }

    public String nameOnCard() {
        return name_on_card;
    }
}
