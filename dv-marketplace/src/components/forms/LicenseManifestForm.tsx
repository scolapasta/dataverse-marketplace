import React, { useRef } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import type { LicenseManifest } from "../../types/MarketplaceTypes";
import { FormInputTextArea, FormInputTextField } from "../UI/FormInputFields";
import { toast } from "react-toastify";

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

const normalizeManifest = (raw: any): LicenseManifest => ({
  name: raw?.name || "",
  shortDescription: raw?.shortDescription || raw?.description || "",
  uri: raw?.uri || "",
  iconUrl: raw?.iconUrl || "",
  active: raw?.active === undefined ? true : Boolean(raw.active),
  sortOrder: typeof raw?.sortOrder === "number" ? raw.sortOrder : undefined,
  rightsIdentifier: raw?.rightsIdentifier || "",
  rightsIdentifierScheme: raw?.rightsIdentifierScheme || "",
  schemeUri: raw?.schemeUri || "",
  languageCode: raw?.languageCode || "",
});

const LicenseManifestForm = ({
  show,
  onCancel,
  onSave,
  initialManifest,
}: {
  show: boolean;
  onCancel: () => void;
  onSave: (manifest: LicenseManifest) => void;
  initialManifest?: LicenseManifest;
}) => {
  const [formManifest, setFormManifest] = React.useState<LicenseManifest>(initialManifest ?? defaultManifest);
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (show) {
      setFormManifest(initialManifest ?? defaultManifest);
    }
  }, [show, initialManifest]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormManifest((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : type === "number" ? (value === "" ? undefined : Number(value)) : value,
    }));
  };

  const handleUploadJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      try {
        const json = JSON.parse(text);
        setFormManifest(normalizeManifest(json));
      } catch {
        toast.error("Invalid JSON file format.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <Modal show={show} onHide={onCancel} size="lg" centered backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Edit License Manifest</Modal.Title>
        <div className="d-flex ms-auto gap-2">
          <Button
            variant="primary"
            onClick={() => {
              fileInputRef.current?.click();
            }}
          >
            Upload JSON
          </Button>
          <input
            type="file"
            accept=".json"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={(e) => {
              handleUploadJson(e);
              e.target.value = "";
            }}
          />
          <Button variant="outline-secondary" onClick={() => setFormManifest(defaultManifest)}>
            Reset
          </Button>
        </div>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <FormInputTextField id="name" name="name" label="Name" value={formManifest.name || ""} onChange={handleChange} />
          <FormInputTextArea id="shortDescription" name="shortDescription" label="Short Description" value={formManifest.shortDescription || ""} onChange={handleChange} />
          <FormInputTextField id="uri" name="uri" label="URI" value={formManifest.uri || ""} onChange={handleChange} />
          <FormInputTextField id="iconUrl" name="iconUrl" label="Icon URL" value={formManifest.iconUrl || ""} onChange={handleChange} />
          <FormInputTextField
            id="rightsIdentifier"
            name="rightsIdentifier"
            label="Rights Identifier"
            value={formManifest.rightsIdentifier || ""}
            onChange={handleChange}
          />
          <FormInputTextField
            id="rightsIdentifierScheme"
            name="rightsIdentifierScheme"
            label="Rights Identifier Scheme"
            value={formManifest.rightsIdentifierScheme || ""}
            onChange={handleChange}
          />
          <FormInputTextField id="schemeUri" name="schemeUri" label="Scheme URI" value={formManifest.schemeUri || ""} onChange={handleChange} />
          <FormInputTextField
            id="languageCode"
            name="languageCode"
            label="Language Code"
            value={formManifest.languageCode || ""}
            onChange={handleChange}
          />

          <Button
            variant="primary"
            type="button"
            onClick={() => onSave(formManifest)}
          >
            Save
          </Button>
          <Button variant="outline-secondary" className="ms-2" onClick={onCancel}>
            Cancel
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default LicenseManifestForm;
