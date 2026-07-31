package org.dataverse.marketplace;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

import org.dataverse.marketplace.payload.LicenseDTO;
import org.dataverse.marketplace.payload.ServerMessageResponse;
import org.dataverse.marketplace.payload.auth.response.JwtResponse;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import static org.dataverse.marketplace.TestUtils.assertPresent;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public class LicensesTest {

    @LocalServerPort
    private int port;

    private final RestTemplate restTemplate = new RestTemplate();

    @Test
    public void testCreateRequiresAuthentication() {
        String serverUrl = getServerUrl();

        assertThrows(HttpClientErrorException.Unauthorized.class, () -> {
            restTemplate.postForEntity(
                serverUrl + "/licenses",
                new HttpEntity<>(buildLicensePayload("anon", true), new HttpHeaders()),
                LicenseDTO.class
            );
        });
    }

    @Test
    public void testDraftVisibilityAndPublishFlow() {
        String serverUrl = getServerUrl();

        JwtResponse adminLogin = LoginAndAuthTest.testLogin("admin", "admin", restTemplate, serverUrl);
        assertNotNull(adminLogin);
        HttpHeaders adminHeaders = adminHeaders(serverUrl);

        LicenseDTO created = createLicense(serverUrl, adminHeaders, buildLicensePayload("visibility", true));
        assertEquals("draft", created.getStatus());

        // Anonymous users should not see draft licenses
        assertThrows(HttpClientErrorException.NotFound.class, () -> {
            restTemplate.getForEntity(serverUrl + "/licenses/" + created.getId(), LicenseDTO.class);
        });

        // Admin can see draft license
        ResponseEntity<LicenseDTO> adminView = restTemplate.exchange(
            serverUrl + "/licenses/" + created.getId(),
            HttpMethod.GET,
            new HttpEntity<>(adminHeaders),
            LicenseDTO.class
        );
        assertEquals(HttpStatus.OK, adminView.getStatusCode());

        // Publish as admin, then anonymous can see
        ResponseEntity<ServerMessageResponse> publishResponse = restTemplate.exchange(
            serverUrl + "/licenses/" + created.getId() + "/publish",
            HttpMethod.PUT,
            new HttpEntity<>(adminHeaders),
            ServerMessageResponse.class
        );
        assertEquals(HttpStatus.OK, publishResponse.getStatusCode());

        ResponseEntity<LicenseDTO> publicView = restTemplate.getForEntity(
            serverUrl + "/licenses/" + created.getId(),
            LicenseDTO.class
        );
        assertEquals(HttpStatus.OK, publicView.getStatusCode());
    }

    @Test
    public void testFiltersAndOwnerListEndpoint() {
        String serverUrl = getServerUrl();

        JwtResponse adminLogin = LoginAndAuthTest.testLogin("admin", "admin", restTemplate, serverUrl);
        assertNotNull(adminLogin);
        HttpHeaders adminHeaders = adminHeaders(serverUrl);
        LicenseDTO activeLicense = createLicense(serverUrl, adminHeaders, buildLicensePayload("active", true));
        LicenseDTO inactiveLicense = createLicense(serverUrl, adminHeaders, buildLicensePayload("inactive", false));

        ResponseEntity<LicenseDTO[]> ownerListResponse = restTemplate.exchange(
            serverUrl + "/users/" + adminLogin.getId() + "/licenses",
            HttpMethod.GET,
            new HttpEntity<>(adminHeaders),
            LicenseDTO[].class
        );
        assertEquals(HttpStatus.OK, ownerListResponse.getStatusCode());
        LicenseDTO[] ownerLicenses = assertPresent(ownerListResponse);
        assertTrue(ownerLicenses.length >= 2);

        // Admin can filter draft + active and should find only active draft
        ResponseEntity<LicenseDTO[]> filteredResponse = restTemplate.exchange(
            serverUrl + "/licenses?status=draft&active=true",
            HttpMethod.GET,
            new HttpEntity<>(adminHeaders),
            LicenseDTO[].class
        );
        assertEquals(HttpStatus.OK, filteredResponse.getStatusCode());

        LicenseDTO[] filtered = assertPresent(filteredResponse);
        assertTrue(Arrays.stream(filtered).anyMatch(l -> l.getId().equals(activeLicense.getId())));
        assertFalse(Arrays.stream(filtered).anyMatch(l -> l.getId().equals(inactiveLicense.getId())));
    }

    @Test
    public void testAdminCanUpdateAndDelete() {
        String serverUrl = getServerUrl();

        HttpHeaders adminHeaders = adminHeaders(serverUrl);
        LicenseDTO created = createLicense(serverUrl, adminHeaders, buildLicensePayload("ownerops", true));
        assertEquals("Manifest description ownerops", created.getManifestDescription());

        Map<String, Object> updatePayload = buildLicensePayload("ownerops-updated", false);
        ResponseEntity<ServerMessageResponse> updateResponse = restTemplate.exchange(
            serverUrl + "/licenses/" + created.getId(),
            HttpMethod.PUT,
            new HttpEntity<>(updatePayload, adminHeaders),
            ServerMessageResponse.class
        );
        assertEquals(HttpStatus.OK, updateResponse.getStatusCode());

        ResponseEntity<LicenseDTO> updatedResponse = restTemplate.exchange(
            serverUrl + "/licenses/" + created.getId(),
            HttpMethod.GET,
            new HttpEntity<>(adminHeaders),
            LicenseDTO.class
        );
        assertEquals(HttpStatus.OK, updatedResponse.getStatusCode());
        LicenseDTO updated = assertPresent(updatedResponse);
        assertEquals("Manifest description ownerops-updated", updated.getManifestDescription());
        assertEquals("Creative Commons Attribution ownerops-updated", updated.getShortDescription());

        ResponseEntity<ServerMessageResponse> deleteResponse = restTemplate.exchange(
            serverUrl + "/licenses/" + created.getId(),
            HttpMethod.DELETE,
            new HttpEntity<>(adminHeaders),
            ServerMessageResponse.class
        );
        assertEquals(HttpStatus.OK, deleteResponse.getStatusCode());
    }

    private String getServerUrl() {
        return "http://localhost:" + port + "/api";
    }

    private HttpHeaders adminHeaders(String serverUrl) {
        JwtResponse adminLogin = LoginAndAuthTest.testLogin("admin", "admin", restTemplate, serverUrl);
        assertNotNull(adminLogin);
        return authHeaders(adminLogin.getAccessToken());
    }

    private HttpHeaders authHeaders(String token) {
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);
        headers.setContentType(MediaType.APPLICATION_JSON);
        return headers;
    }

    private LicenseDTO createLicense(String serverUrl, HttpHeaders headers, Map<String, Object> payload) {
        ResponseEntity<LicenseDTO> postResponse = restTemplate.postForEntity(
            serverUrl + "/licenses",
            new HttpEntity<>(payload, headers),
            LicenseDTO.class
        );

        assertEquals(HttpStatus.OK, postResponse.getStatusCode());
        return assertPresent(postResponse);
    }

    private Map<String, Object> buildLicensePayload(String suffix, boolean active) {
        Map<String, Object> payload = new HashMap<>();
        payload.put("name", "CC-BY 4.0 " + suffix);
        payload.put("manifestName", "CC-BY 4.0 (Manifest) " + suffix);
        payload.put("uri", "https://creativecommons.org/licenses/by/4.0/" + suffix);
        payload.put("shortDescription", "Creative Commons Attribution " + suffix);
        payload.put("manifestDescription", "Manifest description " + suffix);
        payload.put("iconUrl", "https://creativecommons.org/images/deed/cc_icon_white_x2.png");
        payload.put("active", active);
        payload.put("sortOrder", 10);
        payload.put("rightsIdentifier", "CC-BY-4.0");
        payload.put("rightsIdentifierScheme", "SPDX");
        payload.put("schemeUri", "https://spdx.org/licenses/");
        payload.put("languageCode", "en");
        return payload;
    }
}
