package com.bandage.ecommerce.card;

public record CardResponse(
    Long id,
    String card_no,
    int expire_month,
    int expire_year,
    String name_on_card
) {
    public static CardResponse from(PaymentCard card) {
        return new CardResponse(
            card.getId(),
            "************" + card.getCardLastFour(),
            card.getExpireMonth(),
            card.getExpireYear(),
            card.getNameOnCard()
        );
    }
}
