package com.bandage.ecommerce.user;

import com.bandage.ecommerce.role.Role;

public record UserSummary(Long id, String name, String email, Role role) {
    public static UserSummary from(UserAccount user) {
        return new UserSummary(user.getId(), user.getName(), user.getEmail(), user.getRole());
    }
}
