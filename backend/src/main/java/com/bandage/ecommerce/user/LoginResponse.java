package com.bandage.ecommerce.user;

public record LoginResponse(String token, UserSummary user) {
}
