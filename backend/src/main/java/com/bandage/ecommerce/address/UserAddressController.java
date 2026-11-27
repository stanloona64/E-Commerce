package com.bandage.ecommerce.address;

import com.bandage.ecommerce.user.UserAccount;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserAddressController {
    private final UserAddressService addressService;

    public UserAddressController(UserAddressService addressService) {
        this.addressService = addressService;
    }

    @GetMapping("/user/address")
    public List<AddressResponse> list(@AuthenticationPrincipal UserAccount user) {
        return addressService.list(user);
    }

    @PostMapping("/user/address")
    @ResponseStatus(HttpStatus.CREATED)
    public AddressResponse create(
        @AuthenticationPrincipal UserAccount user,
        @Valid @RequestBody AddressRequest request
    ) {
        return addressService.create(user, request);
    }

    @PutMapping("/user/address")
    public AddressResponse update(
        @AuthenticationPrincipal UserAccount user,
        @Valid @RequestBody AddressRequest request
    ) {
        return addressService.update(user, request);
    }

    @DeleteMapping("/user/address/{addressId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
        @AuthenticationPrincipal UserAccount user,
        @PathVariable Long addressId
    ) {
        addressService.delete(user, addressId);
    }
}
