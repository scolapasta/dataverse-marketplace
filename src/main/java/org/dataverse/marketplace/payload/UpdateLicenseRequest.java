package org.dataverse.marketplace.payload;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;

@Schema(description = "Request to update a license")
public class UpdateLicenseRequest {

    @Schema(description = "Marketplace display name")
    @NotEmpty
    private String name;

    @Schema(description = "Manifest field `name` used in install/download JSON")
    @NotEmpty
    private String manifestName;

    @Schema(description = "Manifest URI field")
    @NotEmpty
    private String uri;

    @Schema(description = "Marketplace description")
    @NotEmpty
    private String shortDescription;

    @Schema(description = "Manifest field `shortDescription` used in install/download JSON")
    private String manifestDescription;

    private String iconUrl;
    private Boolean active = true;
    private Integer sortOrder;
    private String rightsIdentifier;
    private String rightsIdentifierScheme;
    private String schemeUri;
    private String languageCode;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getUri() {
        return uri;
    }

    public void setUri(String uri) {
        this.uri = uri;
    }

    public String getManifestName() {
        return manifestName;
    }

    public void setManifestName(String manifestName) {
        this.manifestName = manifestName;
    }

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public String getManifestDescription() {
        return manifestDescription;
    }

    public void setManifestDescription(String manifestDescription) {
        this.manifestDescription = manifestDescription;
    }

    public String getIconUrl() {
        return iconUrl;
    }

    public void setIconUrl(String iconUrl) {
        this.iconUrl = iconUrl;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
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
