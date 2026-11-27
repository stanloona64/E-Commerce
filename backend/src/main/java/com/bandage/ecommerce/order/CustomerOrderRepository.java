package com.bandage.ecommerce.order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.EntityGraph;
import java.util.List;

public interface CustomerOrderRepository extends JpaRepository<CustomerOrder, Long> {
    @EntityGraph(attributePaths = "products")
    List<CustomerOrder> findAllByUser_IdOrderByOrderDateDesc(Long userId);
}
