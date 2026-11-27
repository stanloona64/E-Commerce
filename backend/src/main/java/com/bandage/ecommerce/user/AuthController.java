package com.bandage.ecommerce.user;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Locale;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import com.bandage.ecommerce.role.Role;
import com.bandage.ecommerce.role.RoleRepository;

@RestController
public class AuthController {
    private final AuthService authService;
    private final RoleRepository roleRepository;

    public AuthController(AuthService authService, RoleRepository roleRepository) {
        this.authService = authService;
        this.roleRepository = roleRepository;
    }

    @GetMapping("/roles")
    public List<Role> roles() {
        return roleRepository.findAllByOrderByIdAsc().stream()
            .filter(role -> {
                String code = role.getCode().toLowerCase(Locale.ROOT);
                return code.equals("customer") || code.equals("store");
            })
            .toList();
    }

    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public UserSummary signup(@Valid @RequestBody SignupRequest request) {
        return authService.signup(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/verify")
    public LoginResponse verify(@AuthenticationPrincipal UserAccount user) {
        return authService.verify(user);
    }
}
