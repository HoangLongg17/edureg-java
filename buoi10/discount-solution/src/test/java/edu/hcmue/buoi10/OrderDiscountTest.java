package edu.hcmue.buoi10;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.math.BigDecimal;
import java.util.stream.Stream;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.api.Test;

class OrderDiscountTest {
    static Stream<Arguments> validOrders() {
        return Stream.of(
            Arguments.of("0", false, "0"),
            Arguments.of("499999", false, "499999"),
            Arguments.of("500000", false, "450000"),
            Arguments.of("500000", true, "425000"),
            Arguments.of("999999", false, "899999"),
            Arguments.of("1000000", false, "850000"),
            Arguments.of("1000000", true, "800000"),
            Arguments.of("50000000", true, "40000000")
        );
    }

    @ParameterizedTest
    @MethodSource("validOrders")
    void returnsExpectedAmount(String order, boolean gold, String expected) {
        assertEquals(0, OrderDiscount.amountDue(new BigDecimal(order), gold)
            .compareTo(new BigDecimal(expected)));
    }

    @Test
    void rejectsAmountAboveMaximum() {
        assertThrows(IllegalArgumentException.class,
            () -> OrderDiscount.amountDue(new BigDecimal("50000001"), false));
    }

    @Test
    void rejectsNegativeAmount() {
        assertThrows(IllegalArgumentException.class,
            () -> OrderDiscount.amountDue(new BigDecimal("-1"), false));
    }
}
