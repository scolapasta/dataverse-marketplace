import React from "react";
import { Alert, Modal } from "react-bootstrap";
import type { License } from "../../../types/MarketplaceTypes";
import { FormInput, FormInputCheckbox, FormInputTextField } from "../../UI/FormInputFields";
import useInstallLicenseFrame from "./useInstallLicenseFrame";

function InstallLicenseFrame({
  license,
  showModal,
  setShowModal,
}: {
  license?: License;
  showModal?: boolean;
  setShowModal?: (show: boolean) => void;
}) {
  const { handleClose, hostnames, sendData } = useInstallLicenseFrame({ setShowModal });

  const [formData, setFormData] = React.useState({
    hostname: "",
    apiToken: "",
    useHttps: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <Modal show={showModal} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Install License</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="info" className="text-center">
          <span className="bi-info-circle">
            &nbsp; API token is only sent to the Dataverse URL you provide.
          </span>
        </Alert>
        <form>
          <FormInputTextField
            label="Hostname"
            name="hostname"
            id="hostname"
            datalist="hostnames"
            value={formData.hostname}
            onChange={handleChange}
          />
          <datalist id="hostnames" style={{ position: "absolute", zIndex: 1 }}>
            {[...new Set(hostnames)].map((hostname: string) => (
              <option key={hostname} value={hostname} />
            ))}
          </datalist>

          <FormInput
            label="API Token"
            name="apiToken"
            id="apiToken"
            htmlType="password"
            value={formData.apiToken}
            onChange={handleChange}
          />
          <FormInputCheckbox
            label="Use https"
            name="useHttps"
            id="useHttps"
            checked={formData.useHttps}
            onChange={handleChange}
          />

          <button
            type="button"
            className="btn btn-primary bi-rocket-takeoff"
            onClick={() => sendData(license, formData)}
          >
            <span className="me-1"></span>Install
          </button>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default InstallLicenseFrame;
