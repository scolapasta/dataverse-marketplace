import React from "react";
import { Alert, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { LicenseManifest } from "../../../types/MarketplaceTypes";
import LicenseManifestForm from "../LicenseManifestForm";
import useEditLicenseForm from "./useEditLicenseForm";

const toManifest = (license: any): LicenseManifest => ({
  name: license?.manifestName || license?.name || "",
  shortDescription: license?.manifestDescription || "",
  uri: license?.uri || "",
  iconUrl: license?.iconUrl || "",
  active: license?.active ?? true,
  sortOrder: license?.sortOrder,
  rightsIdentifier: license?.rightsIdentifier || "",
  rightsIdentifierScheme: license?.rightsIdentifierScheme || "",
  schemeUri: license?.schemeUri || "",
  languageCode: license?.languageCode || "",
});

const EditLicenseForm = () => {
  const {
    license,
    userContext,
    handleMarketplaceSubmit,
    handleManifestSave,
    handleDelete,
    handlePublish,
    handleUnpublish,
  } = useEditLicenseForm();

  const [showManifestEdit, setShowManifestEdit] = React.useState(false);
  const [manifest, setManifest] = React.useState<LicenseManifest>(toManifest(null));
  const [marketplaceData, setMarketplaceData] = React.useState({
    name: "",
    description: "",
  });

  React.useEffect(() => {
    if (license) {
      setMarketplaceData({
        name: license.name || "",
        description: license.shortDescription || "",
      });
      setManifest(toManifest(license));
    }
  }, [license]);

  const handleMarketplaceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setMarketplaceData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container" style={{ marginTop: "120px" }}>
      <Alert variant="light">
        <div className="container">
          <div className="row">
            <h1 className="col-6">
              {license?.name}
              {license?.status === "draft" && (
                <span className="badge bg-warning text-dark ms-2" style={{ fontSize: "0.35em", verticalAlign: "middle" }}>
                  DRAFT
                </span>
              )}
            </h1>
            <div className="col-6 d-flex justify-content-end align-items-center gap-2">
              {userContext.user?.roles.includes("ADMIN") && license?.status === "draft" && (
                <Button variant="success" onClick={handlePublish}>Make Public</Button>
              )}
              {userContext.user?.roles.includes("ADMIN") && license?.status === "public" && (
                <Button variant="warning" onClick={handleUnpublish}>Revert to Draft</Button>
              )}
            </div>
          </div>
        </div>
      </Alert>

      <form onSubmit={(e) => handleMarketplaceSubmit(e, manifest)}>
        <h5>Marketplace Info</h5>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Marketplace Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={marketplaceData.name}
            onChange={handleMarketplaceChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Marketplace Description</label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            value={marketplaceData.description}
            onChange={handleMarketplaceChange}
            required
          />
        </div>

        <div className="d-flex align-items-center">
          <div>
            <Button variant="primary" type="submit">Update</Button>
            <Button
              variant="secondary"
              className="bi bi-arrow-bar-left ms-2"
              as={Link as any}
              to={`/licenses/view/${license?.id}`}
            >
              <span className="me-1"></span>View
            </Button>
          </div>
          <div className="ms-auto">
            <Button variant="outline-secondary" className="bi bi-trash" onClick={handleDelete}>Delete</Button>
          </div>
        </div>
      </form>

      <hr />

      <h5>Manifest Info</h5>
      <p className="mb-2">
        Edit install payload fields (name, URI, rights metadata, etc.).
      </p>
      <Button
        type="button"
        variant="secondary"
        className="bi bi-pen"
        onClick={() => setShowManifestEdit(true)}
      >
        <span className="me-1"></span>Edit Manifest
      </Button>

      <LicenseManifestForm
        show={showManifestEdit}
        initialManifest={manifest}
        onSave={async (newManifest) => {
          const saved = await handleManifestSave(newManifest, marketplaceData);
          if (saved) {
            setManifest(newManifest);
            setShowManifestEdit(false);
          }
        }}
        onCancel={() => setShowManifestEdit(false)}
      />
    </div>
  );
};

export default EditLicenseForm;
