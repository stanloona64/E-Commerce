package com.bandage.ecommerce.card;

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
public class PaymentCardController {
    private final PaymentCardService cardService;

    public PaymentCardController(PaymentCardService cardService) {
        this.cardService = cardService;
    }

    @GetMapping("/user/card")
    public List<CardResponse> list(@AuthenticationPrincipal UserAccount user) {
        return cardService.list(user);
    }

    @PostMapping("/user/card")
    @ResponseStatus(HttpStatus.CREATED)
    public CardResponse create(
        @AuthenticationPrincipal UserAccount user,
        @Valid @RequestBody CardRequest request
    ) {
        return cardService.create(user, request);
    }

    @PutMapping("/user/card")
    public CardResponse update(
        @AuthenticationPrincipal UserAccount user,
        @Valid @RequestBody CardRequest request
    ) {
        return cardService.update(user, request);
    }

    @DeleteMapping("/user/card/{cardId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
        @AuthenticationPrincipal UserAccount user,
        @PathVariable Long cardId
    ) {
        cardService.delete(user, cardId);
    }
}
