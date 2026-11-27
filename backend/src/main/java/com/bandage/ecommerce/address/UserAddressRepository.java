package com.bandage.ecommerce.address;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserAddressRepository extends JpaRepository<UserAddress, Long> {
    List<UserAddress> findAllByUser_IdOrderByIdDesc(Long userId);

    Optional<UserAddress> findByIdAndUser_Id(Long id, Long userId);
}
