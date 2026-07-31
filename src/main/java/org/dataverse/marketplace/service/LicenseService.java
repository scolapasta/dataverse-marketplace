package org.dataverse.marketplace.service;

import java.util.ArrayList;
import java.util.List;

import org.dataverse.marketplace.model.License;
import org.dataverse.marketplace.model.User;
import org.dataverse.marketplace.payload.AddLicenseRequest;
import org.dataverse.marketplace.payload.LicenseDTO;
import org.dataverse.marketplace.payload.UpdateLicenseRequest;
import org.dataverse.marketplace.repository.LicenseRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.stereotype.Service;

@Service
public class LicenseService {

    @Autowired
    private LicenseRepo licenseRepo;

    @Autowired
    private MarketplaceItemService marketplaceItemService;

    public List<LicenseDTO> getFilteredLicenses(
        org.dataverse.marketplace.model.enums.ItemStatus status,
        Boolean active,
        User currentUser
    ) {
        boolean isAdmin = marketplaceItemService.isAdmin(currentUser);
        Long userId = currentUser != null ? currentUser.getId() : null;

        List<License> licenses = licenseRepo.findByVisibilityAndFilters(isAdmin, userId, status, active);
        ArrayList<LicenseDTO> dtos = new ArrayList<>();
        for (License license : licenses) {
            dtos.add(new LicenseDTO(license));
        }
        return dtos;
    }

    public List<LicenseDTO> getAllLicensesByOwnerId(Long ownerId) {
        List<License> licenses = licenseRepo.findByOwnerId(ownerId);
        ArrayList<LicenseDTO> dtos = new ArrayList<>();
        for (License license : licenses) {
            dtos.add(new LicenseDTO(license));
        }
        return dtos;
    }

    public License getLicenseById(Long licenseId) {
        return licenseRepo.findById(licenseId).orElse(null);
    }

    @CacheEvict(value = "externalTools", allEntries = true)
    public LicenseDTO addLicense(AddLicenseRequest request, User owner) {
        License license = new License();
        applyRequestToLicense(license, request);
        license.setOwner(owner);
        licenseRepo.save(license);
        return new LicenseDTO(license);
    }

    @CacheEvict(value = "externalTools", allEntries = true)
    public License updateLicense(License license, UpdateLicenseRequest request) {
        applyRequestToLicense(license, request);
        return licenseRepo.save(license);
    }

    @CacheEvict(value = "externalTools", allEntries = true)
    public void deleteLicense(License license) {
        licenseRepo.delete(license);
    }

    @CacheEvict(value = "externalTools", allEntries = true)
    public void makeLicensePublic(Long licenseId) {
        marketplaceItemService.makeItemPublic(licenseId);
    }

    @CacheEvict(value = "externalTools", allEntries = true)
    public void makeLicenseDraft(Long licenseId) {
        marketplaceItemService.makeItemDraft(licenseId);
    }

    private void applyRequestToLicense(License license, AddLicenseRequest request) {
        license.setName(request.getName());
        license.setManifestName(request.getManifestName());
        license.setUri(request.getUri());
        license.setShortDescription(request.getShortDescription());
        license.setManifestDescription(request.getManifestDescription());
        license.setDescription(request.getShortDescription());
        license.setIconUrl(request.getIconUrl());
        license.setActive(request.getActive() == null ? true : request.getActive());
        license.setSortOrder(request.getSortOrder());
        license.setRightsIdentifier(request.getRightsIdentifier());
        license.setRightsIdentifierScheme(request.getRightsIdentifierScheme());
        license.setSchemeUri(request.getSchemeUri());
        license.setLanguageCode(request.getLanguageCode());
    }

    private void applyRequestToLicense(License license, UpdateLicenseRequest request) {
        license.setName(request.getName());
        license.setManifestName(request.getManifestName());
        license.setUri(request.getUri());
        license.setShortDescription(request.getShortDescription());
        license.setManifestDescription(request.getManifestDescription());
        license.setDescription(request.getShortDescription());
        license.setIconUrl(request.getIconUrl());
        license.setActive(request.getActive() == null ? true : request.getActive());
        license.setSortOrder(request.getSortOrder());
        license.setRightsIdentifier(request.getRightsIdentifier());
        license.setRightsIdentifierScheme(request.getRightsIdentifierScheme());
        license.setSchemeUri(request.getSchemeUri());
        license.setLanguageCode(request.getLanguageCode());
    }
}
