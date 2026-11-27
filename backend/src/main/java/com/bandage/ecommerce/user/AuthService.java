package com.bandage.ecommerce.user;

import com.bandage.ecommerce.role.Role;
import com.bandage.ecommerce.role.RoleRepository;
import com.bandage.ecommerce.security.JwtService;
import jakarta.transaction.Transactional;
import java.util.Locale;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final StoreProfileRepository storeProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(
        UserRepository userRepository,
        RoleRepository roleRepository,
        StoreProfileRepository storeProfileRepository,
        PasswordEncoder passwordEncoder,
        AuthenticationManager authenticationManager,
        JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.storeProfileRepository = storeProfileRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @Transactional
    public UserSummary signup(SignupRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists.");
        }

        Role role = roleRepository.findById(request.roleId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selected role does not exist."));
        String roleCode = role.getCode().toLowerCase(Locale.ROOT);

        if (!roleCode.equals("customer") && !roleCode.equals("store")) {
            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Admin accounts must be provisioned by an administrator."
            );
        }
        if (roleCode.equals("store") != (request.store() != null)) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                roleCode.equals("store")
                    ? "Store details are required for store accounts."
                    : "Store details are only valid for store accounts."
            );
        }
        if (request.store() != null) {
            validateStoreDetails(request.store());
        }

        UserAccount user = userRepository.save(new UserAccount(
            request.name().trim(),
            email,
            passwordEncoder.encode(request.password()),
            role
        ));

        if (request.store() != null) {
            StoreSignupRequest store = request.store();
            storeProfileRepository.save(new StoreProfile(
                user,
                store.name().trim(),
                normalizePhone(store.phone()),
                store.tax_no().trim(),
                store.bank_account().replaceAll("\\s", "").toUpperCase(Locale.ROOT)
            ));
        }

        return UserSummary.from(user);
    }

    public LoginResponse login(LoginRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        try {
            authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.password())
            );
        } catch (BadCredentialsException error) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password.");
        }

        UserAccount user = userRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password."));
        return new LoginResponse(jwtService.createToken(user), UserSummary.from(user));
    }

    public LoginResponse verify(UserAccount user) {
        return new LoginResponse(jwtService.createToken(user), UserSummary.from(user));
    }

    private void validateStoreDetails(StoreSignupRequest store) {
        if (!isValidTurkishPhone(store.phone())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Enter a valid Türkiye phone number.");
        }
        if (!isValidTurkishIban(store.bank_account())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Enter a valid Turkish IBAN.");
        }
    }

    private String normalizePhone(String value) {
        return value.replaceAll("[\\s()-]", "");
    }

    private boolean isValidTurkishPhone(String value) {
        return value != null
            && value.replaceAll("[\\s()-]", "").matches("^(?:(?:\\+90|0090)|0)?[2-5]\\d{9}$");
    }

    private boolean isValidTurkishIban(String value) {
        String iban = value == null ? "" : value.replaceAll("\\s", "").toUpperCase(Locale.ROOT);
        if (!iban.matches("^TR\\d{24}$")) {
            return false;
        }

        String rearranged = iban.substring(4) + iban.substring(0, 4);
        StringBuilder numeric = new StringBuilder();
        for (char character : rearranged.toCharArray()) {
            if (character >= 'A' && character <= 'Z') {
                numeric.append(character - 'A' + 10);
            } else {
                numeric.append(character);
            }
        }

        int remainder = 0;
        for (int index = 0; index < numeric.length(); index++) {
            remainder = (remainder * 10 + numeric.charAt(index) - '0') % 97;
        }
        return remainder == 1;
    }
}
