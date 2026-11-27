package com.bandage.ecommerce.user;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "store_profiles")
public class StoreProfile {
    @Id
    @Column(name = "user_id")
    private Long userId;

    @OneToOne
    @MapsId
    @JoinColumn(name = "user_id")
    private UserAccount user;

    @Column(nullable = false, length = 160)
    private String name;

    @Column(nullable = false, length = 32)
    private String phone;

    @Column(name = "tax_no", nullable = false, length = 11)
    private String taxNo;

    @Column(name = "bank_account", nullable = false, length = 34)
    private String bankAccount;

    protected StoreProfile() {
    }

    public StoreProfile(UserAccount user, String name, String phone, String taxNo, String bankAccount) {
        this.user = user;
        this.name = name;
        this.phone = phone;
        this.taxNo = taxNo;
        this.bankAccount = bankAccount;
    }
}
