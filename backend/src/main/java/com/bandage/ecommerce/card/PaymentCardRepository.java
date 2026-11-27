package com.bandage.ecommerce.card;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentCardRepository extends JpaRepository<PaymentCard, Long> {
    List<PaymentCard> findAllByUser_IdOrderByIdDesc(Long userId);

    Optional<PaymentCard> findByIdAndUser_Id(Long id, Long userId);
}
