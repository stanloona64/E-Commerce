package com.bandage.ecommerce.address;

public record AddressResponse(
    Long id,
    String title,
    String name,
    String surname,
    String phone,
    String city,
    String district,
    String neighborhood,
    String address
) {
    public static AddressResponse from(UserAddress address) {
        return new AddressResponse(
            address.getId(),
            address.getTitle(),
            address.getName(),
            address.getSurname(),
            address.getPhone(),
            address.getCity(),
            address.getDistrict(),
            address.getNeighborhood(),
            address.getAddress()
        );
    }
}
