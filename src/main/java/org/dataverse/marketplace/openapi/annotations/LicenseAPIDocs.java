package org.dataverse.marketplace.openapi.annotations;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

import org.dataverse.marketplace.payload.AddLicenseRequest;
import org.dataverse.marketplace.payload.LicenseDTO;
import org.dataverse.marketplace.payload.ServerMessageResponse;
import org.dataverse.marketplace.payload.UpdateLicenseRequest;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.parameters.RequestBody;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

public @interface LicenseAPIDocs {

    @Target({ ElementType.METHOD })
    @Retention(RetentionPolicy.RUNTIME)
    @Tag(name = "Licenses")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Licenses retrieved", content = @Content(mediaType = "application/json", schema = @Schema(implementation = LicenseDTO[].class))),
        @ApiResponse(responseCode = "500", description = "Internal Server Error", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class)))
    })
    @Operation(summary = "Returns a list of licenses")
    @interface LicensesListDoc {
    }

    @Target({ ElementType.METHOD })
    @Retention(RetentionPolicy.RUNTIME)
    @Tag(name = "Licenses")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "License retrieved", content = @Content(mediaType = "application/json", schema = @Schema(implementation = LicenseDTO.class))),
        @ApiResponse(responseCode = "404", description = "License not found", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class)))
    })
    @Operation(summary = "Get license by id")
    @Parameter(name = "licenseId", description = "License id", required = true, in = ParameterIn.PATH, schema = @Schema(type = "integer", format = "int64"))
    @interface GetLicenseByIdDoc {
    }

    @Target({ ElementType.METHOD })
    @Retention(RetentionPolicy.RUNTIME)
    @Tag(name = "Licenses")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "License created", content = @Content(mediaType = "application/json", schema = @Schema(implementation = LicenseDTO.class))),
        @ApiResponse(responseCode = "401", description = "Unauthorized", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class)))
    })
    @Operation(summary = "Create license")
    @RequestBody(required = true, content = @Content(mediaType = "application/json", schema = @Schema(implementation = AddLicenseRequest.class)))
    @interface AddLicenseDoc {
    }

    @Target({ ElementType.METHOD })
    @Retention(RetentionPolicy.RUNTIME)
    @Tag(name = "Licenses")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "License updated", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class))),
        @ApiResponse(responseCode = "404", description = "License not found", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class)))
    })
    @Operation(summary = "Update license")
    @RequestBody(required = true, content = @Content(mediaType = "application/json", schema = @Schema(implementation = UpdateLicenseRequest.class)))
    @interface UpdateLicenseDoc {
    }

    @Target({ ElementType.METHOD })
    @Retention(RetentionPolicy.RUNTIME)
    @Tag(name = "Licenses")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "License deleted", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class))),
        @ApiResponse(responseCode = "404", description = "License not found", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class)))
    })
    @Operation(summary = "Delete license")
    @interface DeleteLicenseDoc {
    }

    @Target({ ElementType.METHOD })
    @Retention(RetentionPolicy.RUNTIME)
    @Tag(name = "Licenses")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "License published", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class))),
        @ApiResponse(responseCode = "401", description = "Unauthorized", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class)))
    })
    @Operation(summary = "Publish license (admin only)")
    @interface PublishLicenseDoc {
    }

    @Target({ ElementType.METHOD })
    @Retention(RetentionPolicy.RUNTIME)
    @Tag(name = "Licenses")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "License reverted to draft", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class))),
        @ApiResponse(responseCode = "401", description = "Unauthorized", content = @Content(mediaType = "application/json", schema = @Schema(implementation = ServerMessageResponse.class)))
    })
    @Operation(summary = "Unpublish license (admin only)")
    @interface UnpublishLicenseDoc {
    }
}
