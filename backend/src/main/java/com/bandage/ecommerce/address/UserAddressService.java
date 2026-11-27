package com.bandage.ecommerce.address;

import com.bandage.ecommerce.user.UserAccount;
import jakarta.transaction.Transactional;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class UserAddressService {
    private final UserAddressRepository addressRepository;

    public UserAddressService(UserAddressRepository addressRepository) {
        this.addressRepository = addressRepository;
    }

    @Transactional
    public List<AddressResponse> list(UserAccount user) {
        return addressRepository.findAllByUser_IdOrderByIdDesc(user.getId())
            .stream()
            .map(AddressResponse::from)
            .toList();
    }

    @Transactional
    public AddressResponse create(UserAccount user, AddressRequest request) {
        return AddressResponse.from(addressRepository.save(new UserAddress(user, request)));
    }

    @Transactional
    public AddressResponse update(UserAccount user, AddressRequest request) {
        if (request.id() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Address id is required.");
        }

        UserAddress address = findOwnedAddress(user, request.id());
        address.updateFrom(request);
        return AddressResponse.from(addressRepository.save(address));
    }

    @Transactional
    public void delete(UserAccount user, Long addressId) {
        addressRepository.delete(findOwnedAddress(user, addressId));
    }

    private UserAddress findOwnedAddress(UserAccount user, Long addressId) {
        return addressRepository.findByIdAndUser_Id(addressId, user.getId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Address was not found."
            ));
    }
}
