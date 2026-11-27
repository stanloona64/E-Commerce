package com.bandage.ecommerce.card;

import com.bandage.ecommerce.user.UserAccount;
import jakarta.transaction.Transactional;
import java.time.YearMonth;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PaymentCardService {
    private final PaymentCardRepository cardRepository;
    private final CardEncryptionService encryptionService;

    public PaymentCardService(
        PaymentCardRepository cardRepository,
        CardEncryptionService encryptionService
    ) {
        this.cardRepository = cardRepository;
        this.encryptionService = encryptionService;
    }

    @Transactional
    public List<CardResponse> list(UserAccount user) {
        return cardRepository.findAllByUser_IdOrderByIdDesc(user.getId())
            .stream()
            .map(CardResponse::from)
            .toList();
    }

    @Transactional
    public CardResponse create(UserAccount user, CardRequest request) {
        validateExpiry(request);
        PaymentCard card = new PaymentCard(user, request, encryptionService.encrypt(request.cardNo()));
        return CardResponse.from(cardRepository.save(card));
    }

    @Transactional
    public CardResponse update(UserAccount user, CardRequest request) {
        if (request.id() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Card id is required.");
        }
        validateExpiry(request);

        PaymentCard card = findOwnedCard(user, request.id());
        card.updateFrom(request, encryptionService.encrypt(request.cardNo()));
        return CardResponse.from(cardRepository.save(card));
    }

    @Transactional
    public void delete(UserAccount user, Long cardId) {
        cardRepository.delete(findOwnedCard(user, cardId));
    }

    private PaymentCard findOwnedCard(UserAccount user, Long cardId) {
        return cardRepository.findByIdAndUser_Id(cardId, user.getId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Card was not found."
            ));
    }

    private void validateExpiry(CardRequest request) {
        if (YearMonth.of(request.expireYear(), request.expireMonth()).isBefore(YearMonth.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Card has expired.");
        }
    }
}
