package org.dataverse.marketplace.controller.api;

import org.dataverse.marketplace.model.License;
import org.dataverse.marketplace.model.User;
import org.dataverse.marketplace.model.enums.ItemStatus;
import org.dataverse.marketplace.openapi.annotations.LicenseAPIDocs;
import org.dataverse.marketplace.payload.AddLicenseRequest;
import org.dataverse.marketplace.payload.LicenseDTO;
import org.dataverse.marketplace.payload.ServerMessageResponse;
import org.dataverse.marketplace.payload.UpdateLicenseRequest;
import org.dataverse.marketplace.repository.UserRepo;
import org.dataverse.marketplace.security.ApplicationRoles;
import org.dataverse.marketplace.service.LicenseService;
import org.dataverse.marketplace.service.MarketplaceItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/licenses")
public class LicenseController {

    @Autowired
    private LicenseService licenseService;

    @Autowired
    private UserRepo userRepository;

    @Autowired
    private MarketplaceItemService marketplaceItemService;

    @GetMapping
    @LicenseAPIDocs.LicensesListDoc
    public ResponseEntity<?> getAllLicenses(
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Boolean active
    ) {
        ItemStatus statusEnum = null;
        if (status != null && !status.isEmpty()) {
            try {
                statusEnum = ItemStatus.valueOf(status.toUpperCase());
            } catch (IllegalArgumentException e) {
                // ignore invalid filter
            }
        }

        String authenticatedUsername = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = "anonymousUser".equals(authenticatedUsername)
            ? null
            : userRepository.findByUsername(authenticatedUsername).orElse(null);

        return ResponseEntity.ok(licenseService.getFilteredLicenses(statusEnum, active, currentUser));
    }

    @GetMapping("/{licenseId}")
    @LicenseAPIDocs.GetLicenseByIdDoc
    public ResponseEntity<?> getLicenseById(@PathVariable("licenseId") Long licenseId) {
        License license = licenseService.getLicenseById(licenseId);

        if (!marketplaceItemService.canViewItem(license, SecurityContextHolder.getContext().getAuthentication())) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ServerMessageResponse(
                    HttpStatus.NOT_FOUND,
                    "License not found",
                    String.format("License with ID %d not found.", licenseId)
                ));
        }

        return ResponseEntity.ok(new LicenseDTO(license));
    }

    @PreAuthorize("isAuthenticated()")
    @PostMapping
    @LicenseAPIDocs.AddLicenseDoc
    public ResponseEntity<?> addLicense(@Valid @RequestBody AddLicenseRequest request) {
        String authenticatedUser = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(authenticatedUser).orElse(null);
        return ResponseEntity.ok(licenseService.addLicense(request, user));
    }

    @PreAuthorize(ApplicationRoles.ADMIN_ROLE
        + " or (isAuthenticated() and @licenseService.getLicenseById(#licenseId).getOwner().getId() == authentication.getPrincipal().getId)")
    @PutMapping("/{licenseId}")
    @LicenseAPIDocs.UpdateLicenseDoc
    public ResponseEntity<?> updateLicense(
        @PathVariable("licenseId") Long licenseId,
        @Valid @RequestBody UpdateLicenseRequest request
    ) {
        License license = licenseService.getLicenseById(licenseId);
        if (license == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ServerMessageResponse(
                HttpStatus.NOT_FOUND,
                "Resource not found",
                String.format("License with ID %d was not found.", licenseId)
            ));
        }

        licenseService.updateLicense(license, request);
        return ResponseEntity.ok(new ServerMessageResponse(
            HttpStatus.OK,
            "License updated",
            String.format("License with ID %d was updated.", licenseId)
        ));
    }

    @PreAuthorize(ApplicationRoles.ADMIN_ROLE
        + " or (isAuthenticated() and @licenseService.getLicenseById(#licenseId).getOwner().getId() == authentication.getPrincipal().getId)")
    @DeleteMapping("/{licenseId}")
    @LicenseAPIDocs.DeleteLicenseDoc
    public ResponseEntity<?> deleteLicense(@PathVariable("licenseId") Long licenseId) {
        License license = licenseService.getLicenseById(licenseId);
        if (license == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ServerMessageResponse(
                HttpStatus.NOT_FOUND,
                "Resource not found",
                String.format("License with ID %d was not found.", licenseId)
            ));
        }

        licenseService.deleteLicense(license);
        return ResponseEntity.ok(new ServerMessageResponse(
            HttpStatus.OK,
            "License deleted",
            String.format("License with ID %d was deleted.", licenseId)
        ));
    }

    @PreAuthorize(ApplicationRoles.ADMIN_ROLE)
    @PutMapping("/{licenseId}/publish")
    @LicenseAPIDocs.PublishLicenseDoc
    public ResponseEntity<?> publishLicense(@PathVariable("licenseId") Long licenseId) {
        try {
            licenseService.makeLicensePublic(licenseId);
            return ResponseEntity.ok(new ServerMessageResponse(
                HttpStatus.OK,
                "License published",
                String.format("License with ID %d is now public.", licenseId)
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ServerMessageResponse(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Error publishing license",
                    e.getMessage()
                ));
        }
    }

    @PreAuthorize(ApplicationRoles.ADMIN_ROLE)
    @PutMapping("/{licenseId}/unpublish")
    @LicenseAPIDocs.UnpublishLicenseDoc
    public ResponseEntity<?> unpublishLicense(@PathVariable("licenseId") Long licenseId) {
        try {
            licenseService.makeLicenseDraft(licenseId);
            return ResponseEntity.ok(new ServerMessageResponse(
                HttpStatus.OK,
                "License reverted to draft",
                String.format("License with ID %d is now a draft.", licenseId)
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ServerMessageResponse(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Error reverting license to draft",
                    e.getMessage()
                ));
        }
    }
}
