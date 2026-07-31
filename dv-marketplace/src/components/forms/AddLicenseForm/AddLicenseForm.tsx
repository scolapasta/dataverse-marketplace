import React from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { LicenseManifest } from "../../../types/MarketplaceTypes";
import LicenseManifestForm from "../LicenseManifestForm";
import useAddLicense from "./useAddLicense";

const defaultManifest: LicenseManifest = {
  name: "",
  shortDescription: "",
  uri: "",
  iconUrl: "",
  active: true,
  sortOrder: undefined,
  rightsIdentifier: "",
  rightsIdentifierScheme: "",
  schemeUri: "",
  languageCode: "",
};

const AddLicenseForm = () => {
  const { handleSubmit } = useAddLicense();
  const [showManifestEdit, setShowManifestEdit] = React.useState(false);
  const [manifest, setManifest] = React.useState<LicenseManifest>(defaultManifest);

  return (
    <div className="container" style={{ marginTop: "40px" }}>
      <h1>Add License</h1>
      <form onSubmit={(e) => handleSubmit(e, manifest)}>
        <h5>Marketplace Info</h5>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Marketplace Name</label>
          <input type="text" className="form-control" id="name" name="name" required />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Marketplace Description</label>
          <textarea className="form-control" id="description" name="description" required />
        </div>

        <p>
          License Manifest Data:{" "}
          <button
            type="button"
            className="btn bi-pen px-0"
            onClick={() => setShowManifestEdit(true)}
          />
        </p>

        <LicenseManifestForm
          show={showManifestEdit}
          initialManifest={manifest}
          onSave={(newManifest) => {
            setManifest(newManifest);
            setShowManifestEdit(false);
          }}
          onCancel={() => setShowManifestEdit(false)}
        />

        <button type="submit" className="btn btn-primary">Save</button>
        <Button variant="outline-secondary" className="ms-2" as={Link as any} to="/licenses">
          Cancel
        </Button>
      </form>
    </div>
  );
};

export default AddLicenseForm;
