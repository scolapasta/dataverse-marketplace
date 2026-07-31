package org.dataverse.marketplace.payload;

import java.io.Serializable;

import org.dataverse.marketplace.model.License;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(name = "License", description = "A marketplace license")
public class LicenseDTO implements Serializable {

    private Long id;
    private Long ownerId;
    @Schema(description = "Marketplace display name")
    private String name;
    @Schema(description = "Manifest field `name` used in install/download JSON")
    private String manifestName;
    private String status;
    @Schema(description = "Manifest URI field")
    private String uri;
    @Schema(description = "Marketplace description")
    private String shortDescription;
    @Schema(description = "Manifest field `shortDescription` used in install/download JSON")
    private String manifestDescription;
    private String iconUrl;
    private boolean active;
    private Integer sortOrder;
    private String rightsIdentifier;
    private String rightsIdentifierScheme;
    private String schemeUri;
    private String languageCode;

    public LicenseDTO() {
    }

    public LicenseDTO(License license) {
        this.id = license.getId();
        this.ownerId = license.getOwner().getId();
        this.name = license.getName();
        this.manifestName = license.getManifestName();
        this.status = license.getStatus() != null ? license.getStatus().getValue() : "draft";
        this.uri = license.getUri();
        this.shortDescription = license.getShortDescription();
        this.manifestDescription = license.getManifestDescription();
        this.iconUrl = license.getIconUrl();
        this.active = license.isActive();
        this.sortOrder = license.getSortOrder();
        this.rightsIdentifier = license.getRightsIdentifier();
        this.rightsIdentifierScheme = license.getRightsIdentifierScheme();
        this.schemeUri = license.getSchemeUri();
        this.languageCode = license.getLanguageCode();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Long ownerId) {
        this.ownerId = ownerId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getManifestName() {
        return manifestName;
    }

    public void setManifestName(String manifestName) {
        this.manifestName = manifestName;
    }

    public String getUri() {
        return uri;
    }

    public void setUri(String uri) {
        this.uri = uri;
    }

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public String getIconUrl() {
        return iconUrl;
    }

    public void setIconUrl(String iconUrl) {
        this.iconUrl = iconUrl;
    }

    public String getManifestDescription() {
        return manifestDescription;
    }

    public void setManifestDescription(String manifestDescription) {
        this.manifestDescription = manifestDescription;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public Integer getSortOrder() {
        return sortOrder;
    }

    public void setSortOrder(Integer sortOrder) {
        this.sortOrder = sortOrder;
    }

    public String getRightsIdentifier() {
        return rightsIdentifier;
    }

    public void setRightsIdentifier(String rightsIdentifier) {
        this.rightsIdentifier = rightsIdentifier;
    }

    public String getRightsIdentifierScheme() {
        return rightsIdentifierScheme;
    }

    public void setRightsIdentifierScheme(String rightsIdentifierScheme) {
        this.rightsIdentifierScheme = rightsIdentifierScheme;
    }

    public String getSchemeUri() {
        return schemeUri;
    }

    public void setSchemeUri(String schemeUri) {
        this.schemeUri = schemeUri;
    }

    public String getLanguageCode() {
        return languageCode;
    }

    public void setLanguageCode(String languageCode) {
        this.languageCode = languageCode;
    }
}
