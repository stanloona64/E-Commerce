package com.bandage.ecommerce.order;

import com.bandage.ecommerce.address.UserAddress;
import com.bandage.ecommerce.address.UserAddressRepository;
import com.bandage.ecommerce.card.PaymentCard;
import com.bandage.ecommerce.card.PaymentCardRepository;
import com.bandage.ecommerce.user.UserAccount;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class OrderService {
    private final CustomerOrderRepository orderRepository;
    private final UserAddressRepository addressRepository;
    private final PaymentCardRepository cardRepository;

    public OrderService(
        CustomerOrderRepository orderRepository,
        UserAddressRepository addressRepository,
        PaymentCardRepository cardRepository
    ) {
        this.orderRepository = orderRepository;
        this.addressRepository = addressRepository;
        this.cardRepository = cardRepository;
    }

    @Transactional
    public OrderResponse create(UserAccount user, OrderRequest request) {
        UserAddress address = addressRepository
            .findByIdAndUser_Id(request.address_id(), user.getId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Address was not found."
            ));
        PaymentCard card = request.payment_card_id() == null
            ? null
            : cardRepository
                .findByIdAndUser_Id(request.payment_card_id(), user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Saved payment method was not found."
                ));

        CustomerOrder order = orderRepository.save(
            new CustomerOrder(user, address, card, request)
        );
        return OrderResponse.from(order);
    }

    @Transactional
    public List<OrderResponse> list(UserAccount user) {
        return orderRepository.findAllByUser_IdOrderByOrderDateDesc(user.getId())
            .stream()
            .map(OrderResponse::from)
            .toList();
    }
}
