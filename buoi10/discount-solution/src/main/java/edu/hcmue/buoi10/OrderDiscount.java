package edu.hcmue.buoi10;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Objects;

public final class OrderDiscount {
    private static final BigDecimal FIVE_HUNDRED_THOUSAND = new BigDecimal("500000");
    private static final BigDecimal ONE_MILLION = new BigDecimal("1000000");
    private static final BigDecimal MAX_ORDER = new BigDecimal("50000000");

    private OrderDiscount() {}

    public static BigDecimal amountDue(BigDecimal order, boolean goldMember) {
        Objects.requireNonNull(order, "order");
        if (order.signum() < 0) {
            throw new IllegalArgumentException("Order cannot be negative");
        }
        if (order.compareTo(MAX_ORDER) > 0) {
            throw new IllegalArgumentException("Order must be from 0 to 50,000,000 VND");
        }

        BigDecimal rate;
        if (order.compareTo(ONE_MILLION) >= 0) {
            rate = new BigDecimal("0.15");
        } else if (order.compareTo(FIVE_HUNDRED_THOUSAND) >= 0) {
            rate = new BigDecimal("0.10");
        } else {
            rate = BigDecimal.ZERO;
        }
        if (goldMember) rate = rate.add(new BigDecimal("0.05"));

        // Đơn vị thanh toán là đồng; làm tròn HALF_UP tới 1 đồng.
        return order.multiply(BigDecimal.ONE.subtract(rate)).setScale(0, RoundingMode.HALF_UP);
    }
}
