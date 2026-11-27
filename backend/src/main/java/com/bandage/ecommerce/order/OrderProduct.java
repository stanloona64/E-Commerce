package com.bandage.ecommerce.order;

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
@Table(name = "order_products")
public class OrderProduct {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "order_id", nullable = false)
    private CustomerOrder order;

    @Column(name = "product_id", nullable = false)
    private Long productId;

    @Column(nullable = false)
    private int count;

    @Column(nullable = false, length = 500)
    private String detail;

    protected OrderProduct() {
    }

    public OrderProduct(CustomerOrder order, OrderProductRequest request) {
        this.order = order;
        this.productId = request.product_id();
        this.count = request.count();
        this.detail = request.detail() == null ? "" : request.detail().trim();
    }

    public Long getProductId() {
        return productId;
    }

    public int getCount() {
        return count;
    }

    public String getDetail() {
        return detail;
    }
}
