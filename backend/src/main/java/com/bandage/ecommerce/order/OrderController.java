package com.bandage.ecommerce.order;

import com.bandage.ecommerce.user.UserAccount;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/order")
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse create(
        @AuthenticationPrincipal UserAccount user,
        @Valid @RequestBody OrderRequest request
    ) {
        return orderService.create(user, request);
    }

    @GetMapping("/order")
    public List<OrderResponse> list(@AuthenticationPrincipal UserAccount user) {
        return orderService.list(user);
    }
}
