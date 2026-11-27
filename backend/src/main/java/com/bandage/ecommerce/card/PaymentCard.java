package com.bandage.ecommerce.card;

import com.bandage.ecommerce.user.UserAccount;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "user_cards")
public class PaymentCard {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private UserAccount user;

    @Column(name = "card_no_encrypted", nullable = false, length = 256)
    private String encryptedCardNumber;

    @Column(name = "card_last_four", nullable = false, length = 4)
    private String cardLastFour;

    @Column(name = "expire_month", nullable = false)
    private int expireMonth;

    @Column(name = "expire_year", nullable = false)
    private int expireYear;

    @Column(name = "name_on_card", nullable = false, length = 100)
    private String nameOnCard;

    protected PaymentCard() {
    }

    public PaymentCard(UserAccount user, CardRequest request, String encryptedCardNumber) {
        this.user = user;
        updateFrom(request, encryptedCardNumber);
    }

    public void updateFrom(CardRequest request, String encryptedCardNumber) {
        this.encryptedCardNumber = encryptedCardNumber;
        this.cardLastFour = request.cardNo().substring(request.cardNo().length() - 4);
        this.expireMonth = request.expireMonth();
        this.expireYear = request.expireYear();
        this.nameOnCard = request.nameOnCard().trim();
    }

    public Long getId() {
        return id;
    }

    public String getCardLastFour() {
        return cardLastFour;
    }

    public int getExpireMonth() {
        return expireMonth;
    }

    public int getExpireYear() {
        return expireYear;
    }

    public String getNameOnCard() {
        return nameOnCard;
    }
}
