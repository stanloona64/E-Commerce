package com.bandage.ecommerce;

import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.emptyOrNullString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthApiIntegrationTest {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @BeforeEach
    void seedRoles() {
        jdbcTemplate.update("DELETE FROM order_products");
        jdbcTemplate.update("DELETE FROM customer_orders");
        jdbcTemplate.update("DELETE FROM user_cards");
        jdbcTemplate.update("DELETE FROM user_addresses");
        jdbcTemplate.update("DELETE FROM users");
        jdbcTemplate.update("DELETE FROM roles");
        jdbcTemplate.update(
            "INSERT INTO roles (id, name, code) VALUES (?, ?, ?)",
            1, "Yönetici", "admin"
        );
        jdbcTemplate.update(
            "INSERT INTO roles (id, name, code) VALUES (?, ?, ?)",
            2, "Mağaza", "store"
        );
        jdbcTemplate.update(
            "INSERT INTO roles (id, name, code) VALUES (?, ?, ?)",
            3, "Müşteri", "customer"
        );
    }

    @Test
    void publicRolesDoNotOfferAdminRegistration() throws Exception {
        mockMvc.perform(get("/roles"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(2))
            .andExpect(jsonPath("$[0].code").value("store"))
            .andExpect(jsonPath("$[1].code").value("customer"));
    }

    @Test
    void signupCreatesAccountImmediatelyWithoutActivation() throws Exception {
        mockMvc.perform(post("/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "name": "Test Customer",
                      "email": "customer@example.test",
                      "password": "StrongPass1!",
                      "role_id": 3
                    }
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.email").value("customer@example.test"))
            .andExpect(jsonPath("$.role.code").value("customer"))
            .andExpect(jsonPath("$.password").doesNotExist())
            .andExpect(jsonPath("$.activation").doesNotExist());

        String passwordHash = jdbcTemplate.queryForObject(
            "SELECT password_hash FROM users WHERE email = ?",
            String.class,
            "customer@example.test"
        );
        org.junit.jupiter.api.Assertions.assertNotEquals("StrongPass1!", passwordHash);
        org.junit.jupiter.api.Assertions.assertTrue(passwordHash.startsWith("$2"));
    }

    @Test
    void adminRoleCannotBeAssignedThroughPublicSignup() throws Exception {
        mockMvc.perform(post("/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "name": "Test Admin",
                      "email": "admin@example.test",
                      "password": "StrongPass1!",
                      "role_id": 1
                    }
                    """))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.message").value(
                "Admin accounts must be provisioned by an administrator."
            ));
    }

    @Test
    void loginReturnsUserAndSignedTokenForNewlyRegisteredAccount() throws Exception {
        mockMvc.perform(post("/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "name": "Test Customer",
                      "email": "login@example.test",
                      "password": "StrongPass1!",
                      "role_id": 3
                    }
                    """))
            .andExpect(status().isCreated());

        mockMvc.perform(post("/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "email": "login@example.test",
                      "password": "StrongPass1!"
                    }
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token", not(emptyOrNullString())))
            .andExpect(jsonPath("$.user.email").value("login@example.test"))
            .andExpect(jsonPath("$.user.role.code").value("customer"));
    }

    @Test
    void verifyAcceptsRawAuthorizationTokenAndRenewsSession() throws Exception {
        mockMvc.perform(post("/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "name": "Test Customer",
                      "email": "verify@example.test",
                      "password": "StrongPass1!",
                      "role_id": 3
                    }
                    """))
            .andExpect(status().isCreated());

        String loginResponse = mockMvc.perform(post("/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "email": "verify@example.test",
                      "password": "StrongPass1!"
                    }
                    """))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse()
            .getContentAsString();
        String token = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(loginResponse)
            .get("token")
            .asText();

        mockMvc.perform(get("/verify").header("Authorization", token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token", not(emptyOrNullString())))
            .andExpect(jsonPath("$.user.email").value("verify@example.test"))
            .andExpect(jsonPath("$.user.role.code").value("customer"));
    }

    @Test
    void verifyRejectsInvalidToken() throws Exception {
        mockMvc.perform(get("/verify").header("Authorization", "invalid-token"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void addressEndpointsRequireAuthentication() throws Exception {
        mockMvc.perform(get("/user/address"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void authenticatedUserCanCreateReadUpdateAndDeleteOwnAddresses() throws Exception {
        String token = createAuthenticatedUser("address@example.test");
        String address = """
            {
              "title": "ev adresi",
              "name": "Alişan",
              "surname": "Karababa",
              "phone": "05376845834",
              "city": "istanbul",
              "district": "esenler",
              "neighborhood": "Menderes Mahallesi",
              "address": "Örnek Sokak No: 10 Daire: 2"
            }
            """;

        String createdAddress = mockMvc.perform(post("/user/address")
                .header("Authorization", token)
                .contentType(MediaType.APPLICATION_JSON)
                .content(address))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").isNumber())
            .andExpect(jsonPath("$.title").value("ev adresi"))
            .andExpect(jsonPath("$.city").value("istanbul"))
            .andExpect(jsonPath("$.address").value("Örnek Sokak No: 10 Daire: 2"))
            .andReturn()
            .getResponse()
            .getContentAsString();
        long addressId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(createdAddress)
            .get("id")
            .asLong();

        mockMvc.perform(get("/user/address").header("Authorization", token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1))
            .andExpect(jsonPath("$[0].name").value("Alişan"));

        mockMvc.perform(put("/user/address")
                .header("Authorization", token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "id": %d,
                      "title": "iş adresi",
                      "name": "Alişan",
                      "surname": "Karababa",
                      "phone": "05376845834",
                      "city": "ankara",
                      "district": "çankaya",
                      "neighborhood": "Kızılay",
                      "address": "Yeni adres No: 3"
                    }
                    """.formatted(addressId)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("iş adresi"))
            .andExpect(jsonPath("$.city").value("ankara"));

        mockMvc.perform(delete("/user/address/" + addressId)
                .header("Authorization", token))
            .andExpect(status().isNoContent());
        mockMvc.perform(get("/user/address").header("Authorization", token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    void userCannotReadOrDeleteAnotherUsersAddress() throws Exception {
        String ownerToken = createAuthenticatedUser("address-owner@example.test");
        String otherToken = createAuthenticatedUser("address-other@example.test");
        String createdAddress = mockMvc.perform(post("/user/address")
                .header("Authorization", ownerToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "title": "home",
                      "name": "Test",
                      "surname": "Owner",
                      "phone": "5551234567",
                      "city": "istanbul",
                      "district": "kadikoy",
                      "neighborhood": "Moda",
                      "address": "Main Street 1"
                    }
                    """))
            .andExpect(status().isCreated())
            .andReturn()
            .getResponse()
            .getContentAsString();
        long addressId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(createdAddress)
            .get("id")
            .asLong();

        mockMvc.perform(get("/user/address").header("Authorization", otherToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(0));
        mockMvc.perform(delete("/user/address/" + addressId)
                .header("Authorization", otherToken))
            .andExpect(status().isNotFound());
    }

    @Test
    void cardEndpointsRequireAuthentication() throws Exception {
        mockMvc.perform(get("/user/card"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void authenticatedUserCanCreateReadUpdateAndDeleteOwnCards() throws Exception {
        String token = createAuthenticatedUser("card@example.test");
        String cardRequest = """
            {
              "card_no": "1234123412341234",
              "expire_month": 12,
              "expire_year": 2030,
              "name_on_card": "Ali Baş"
            }
            """;

        String createdCard = mockMvc.perform(post("/user/card")
                .header("Authorization", token)
                .contentType(MediaType.APPLICATION_JSON)
                .content(cardRequest))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").isNumber())
            .andExpect(jsonPath("$.card_no").value("************1234"))
            .andExpect(jsonPath("$.name_on_card").value("Ali Baş"))
            .andReturn()
            .getResponse()
            .getContentAsString();
        long cardId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(createdCard)
            .get("id")
            .asLong();

        String encryptedCardNumber = jdbcTemplate.queryForObject(
            "SELECT card_no_encrypted FROM user_cards WHERE id = ?",
            String.class,
            cardId
        );
        org.junit.jupiter.api.Assertions.assertNotEquals("1234123412341234", encryptedCardNumber);

        mockMvc.perform(get("/user/card").header("Authorization", token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1))
            .andExpect(jsonPath("$[0].card_no").value("************1234"));

        mockMvc.perform(put("/user/card")
                .header("Authorization", token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "id": %d,
                      "card_no": "4444333322221111",
                      "expire_month": 1,
                      "expire_year": 2031,
                      "name_on_card": "Ahmet Taş"
                    }
                    """.formatted(cardId)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.card_no").value("************1111"))
            .andExpect(jsonPath("$.name_on_card").value("Ahmet Taş"));

        mockMvc.perform(delete("/user/card/" + cardId)
                .header("Authorization", token))
            .andExpect(status().isNoContent());
        mockMvc.perform(get("/user/card").header("Authorization", token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    void userCannotDeleteAnotherUsersCardAndInvalidCardsAreRejected() throws Exception {
        String ownerToken = createAuthenticatedUser("card-owner@example.test");
        String otherToken = createAuthenticatedUser("card-other@example.test");
        String createdCard = mockMvc.perform(post("/user/card")
                .header("Authorization", ownerToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "card_no": "1234123412341234",
                      "expire_month": 12,
                      "expire_year": 2030,
                      "name_on_card": "Card Owner"
                    }
                    """))
            .andExpect(status().isCreated())
            .andReturn()
            .getResponse()
            .getContentAsString();
        long cardId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(createdCard)
            .get("id")
            .asLong();

        mockMvc.perform(delete("/user/card/" + cardId)
                .header("Authorization", otherToken))
            .andExpect(status().isNotFound());
        mockMvc.perform(post("/user/card")
                .header("Authorization", otherToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "card_no": "1234",
                      "expire_month": 13,
                      "expire_year": 2030,
                      "name_on_card": "Invalid Card"
                    }
                    """))
            .andExpect(status().isBadRequest());
    }

    @Test
    void authenticatedUserCanCreatePendingOrderWithoutSendingCardOrCvvData() throws Exception {
        String token = createAuthenticatedUser("order@example.test");
        String createdAddress = mockMvc.perform(post("/user/address")
                .header("Authorization", token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "title": "home",
                      "name": "Test",
                      "surname": "Customer",
                      "phone": "5551234567",
                      "city": "istanbul",
                      "district": "kadikoy",
                      "neighborhood": "Moda",
                      "address": "Main Street 1"
                    }
                    """))
            .andExpect(status().isCreated())
            .andReturn()
            .getResponse()
            .getContentAsString();
        long addressId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(createdAddress)
            .get("id")
            .asLong();

        String createdCard = mockMvc.perform(post("/user/card")
                .header("Authorization", token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "card_no": "1234123412341234",
                      "expire_month": 12,
                      "expire_year": 2030,
                      "name_on_card": "Test Customer"
                    }
                    """))
            .andExpect(status().isCreated())
            .andReturn()
            .getResponse()
            .getContentAsString();
        long cardId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(createdCard)
            .get("id")
            .asLong();

        String response = mockMvc.perform(post("/order")
                .header("Authorization", token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "address_id": %d,
                      "order_date": "2026-11-27T11:20:00",
                      "payment_card_id": %d,
                      "price": 1919,
                      "products": [
                        { "product_id": 12, "count": 1, "detail": "açık mavi - xl" },
                        { "product_id": 13, "count": 2, "detail": "siyah - lg" }
                      ]
                    }
                    """.formatted(addressId, cardId)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").isNumber())
            .andExpect(jsonPath("$.status").value("PENDING_PAYMENT"))
            .andExpect(jsonPath("$.price").value(1919))
            .andExpect(jsonPath("$.products.length()").value(2))
            .andExpect(jsonPath("$.products[0].product_id").value(12))
            .andExpect(jsonPath("$.card_no").doesNotExist())
            .andExpect(jsonPath("$.card_ccv").doesNotExist())
            .andReturn()
            .getResponse()
            .getContentAsString();

        org.junit.jupiter.api.Assertions.assertFalse(response.contains("1234123412341234"));
        org.junit.jupiter.api.Assertions.assertEquals(
            1,
            jdbcTemplate.queryForObject("SELECT COUNT(*) FROM customer_orders", Integer.class)
        );
        org.junit.jupiter.api.Assertions.assertEquals(
            2,
            jdbcTemplate.queryForObject("SELECT COUNT(*) FROM order_products", Integer.class)
        );
        org.junit.jupiter.api.Assertions.assertEquals(
            0,
            jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM information_schema.columns "
                    + "WHERE UPPER(table_name) = 'CUSTOMER_ORDERS' "
                    + "AND UPPER(column_name) LIKE '%CCV%'",
                Integer.class
            )
        );

        mockMvc.perform(get("/order").header("Authorization", token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1))
            .andExpect(jsonPath("$[0].id").value(
                new com.fasterxml.jackson.databind.ObjectMapper()
                    .readTree(response)
                    .get("id")
                    .asLong()
            ))
            .andExpect(jsonPath("$[0].products.length()").value(2));

        String otherToken = createAuthenticatedUser("order-history-other@example.test");
        mockMvc.perform(get("/order").header("Authorization", otherToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    void orderHistoryRequiresAuthentication() throws Exception {
        mockMvc.perform(get("/order"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void orderCannotUseAnotherUsersAddressOrPaymentMethod() throws Exception {
        String ownerToken = createAuthenticatedUser("order-owner@example.test");
        String otherToken = createAuthenticatedUser("order-other@example.test");
        String address = mockMvc.perform(post("/user/address")
                .header("Authorization", ownerToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "title": "home",
                      "name": "Owner",
                      "surname": "User",
                      "phone": "5551234567",
                      "city": "istanbul",
                      "district": "kadikoy",
                      "neighborhood": "Moda",
                      "address": "Main Street 1"
                    }
                    """))
            .andExpect(status().isCreated())
            .andReturn().getResponse().getContentAsString();
        long addressId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(address).get("id").asLong();
        String card = mockMvc.perform(post("/user/card")
                .header("Authorization", ownerToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "card_no": "1234123412341234",
                      "expire_month": 12,
                      "expire_year": 2030,
                      "name_on_card": "Owner User"
                    }
                    """))
            .andExpect(status().isCreated())
            .andReturn().getResponse().getContentAsString();
        long cardId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(card).get("id").asLong();

        mockMvc.perform(post("/order")
                .header("Authorization", otherToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "address_id": %d,
                      "order_date": "2026-11-27T11:20:00",
                      "payment_card_id": %d,
                      "price": 10,
                      "products": [{ "product_id": 1, "count": 1, "detail": "" }]
                    }
                    """.formatted(addressId, cardId)))
            .andExpect(status().isNotFound());
    }

    @Test
    void duplicateEmailReturnsConflict() throws Exception {
        String signup = """
            {
              "name": "Test Customer",
              "email": "duplicate@example.test",
              "password": "StrongPass1!",
              "role_id": 3
            }
            """;

        mockMvc.perform(post("/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content(signup))
            .andExpect(status().isCreated());
        mockMvc.perform(post("/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content(signup))
            .andExpect(status().isConflict());
    }

    private String createAuthenticatedUser(String email) throws Exception {
        mockMvc.perform(post("/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "name": "Address Test User",
                      "email": "%s",
                      "password": "StrongPass1!",
                      "role_id": 3
                    }
                    """.formatted(email)))
            .andExpect(status().isCreated());

        String loginResponse = mockMvc.perform(post("/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "email": "%s",
                      "password": "StrongPass1!"
                    }
                    """.formatted(email)))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse()
            .getContentAsString();
        return new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(loginResponse)
            .get("token")
            .asText();
    }
}
