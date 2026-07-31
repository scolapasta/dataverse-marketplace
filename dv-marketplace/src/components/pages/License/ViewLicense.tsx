import { useEffect, useState } from "react";
import { Alert, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import useViewLicense from "./useViewLicense";
import InstallLicenseFrame from "./InstallLicenseFrame";

const ViewLicense = () => {
  const {
    showModal,
    setShowModal,
    id,
    license,
    setLicense,
    userContext,
    BASE_URL,
    downloadLicense,
  } = useViewLicense();

  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchLicense = async () => {
      if (!id) return;

      try {
        const headers = userContext.user?.accessToken
          ? { Authorization: `Bearer ${userContext.user.accessToken}` }
          : {};
        const response = await axios.get(`${BASE_URL}/api/licenses/${id}`, { headers });
        setLicense(response.data);
        setNotFound(false);
      } catch (error: any) {
        if (error.response?.status === 404) {
          setNotFound(true);
        } else {
          toast.error("Error fetching license");
        }
      }
    };

    fetchLicense();
  }, [id, BASE_URL, userContext.user?.accessToken]);

  if (notFound) {
    return (
      <div className="container" style={{ marginTop: "120px" }}>
        <Alert variant="warning">
          <h4>License Not Found</h4>
          <p>The license you&apos;re looking for doesn&apos;t exist or you don&apos;t have permission to view it.</p>
          <Link to="/licenses" className="btn btn-primary">Return to Licenses</Link>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: "120px" }}>
      {userContext.user && (userContext.user.roles.includes("ADMIN") || license?.ownerId === userContext.user.id) && (
        <Alert variant="light" className="d-flex justify-content-end">
          <Link to={`/licenses/edit/${id}`} className="btn btn-secondary bi-pen"> Edit</Link>
        </Alert>
      )}

      <div className="container-fluid mb-3" style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "left" }}>
        <div className="row col-12">
          <div className="col-3">
            <div className="card h-100">
              <div className="card-body d-flex flex-column align-items-center text-center">
                <h5 className="mb-3">{license?.name}</h5>
                {license?.iconUrl && (
                  <img
                    src={license.iconUrl}
                    alt={license.name}
                    style={{ maxHeight: "120px", objectFit: "contain" }}
                    className="mb-3"
                  />
                )}
                {license?.status === "draft" && (
                  <span className="badge bg-warning text-dark">DRAFT</span>
                )}
              </div>
            </div>
          </div>
          <div className="col-9 mb-2 py-10" style={{ padding: "10px" }}>
            <p className="mb-3">{license?.shortDescription || ""}</p>
          </div>
        </div>
      </div>

      <div className="container">
        <hr />
        <div className="row align-items-center mb-2">
          <h3 className="col-6">Manifest</h3>
          <div className="col-6 d-flex justify-content-end gap-2">
            <button type="button" className="btn bi bi-rocket-takeoff mkt-action-install" onClick={() => setShowModal(true)}>
              <span className="me-1"></span>Install
            </button>
            <button type="button" className="btn bi-download mkt-action-download" onClick={downloadLicense}>
              <span className="me-1"></span>Download
            </button>
          </div>
        </div>
        <Table bordered size="sm">
          <tbody>
            <tr><th>Name</th><td>{license?.manifestName || ""}</td></tr>
            <tr><th>URI</th><td>{license?.uri}</td></tr>
            <tr><th>Short Description</th><td>{license?.manifestDescription || ""}</td></tr>
            <tr><th>Icon URL</th><td>{license?.iconUrl || ""}</td></tr>
            <tr><th>Rights Identifier</th><td>{license?.rightsIdentifier ?? ""}</td></tr>
            <tr><th>Rights Identifier Scheme</th><td>{license?.rightsIdentifierScheme ?? ""}</td></tr>
            <tr><th>Scheme URI</th><td>{license?.schemeUri ?? ""}</td></tr>
            <tr><th>Language Code</th><td>{license?.languageCode ?? ""}</td></tr>
          </tbody>
        </Table>
      </div>

      <InstallLicenseFrame license={license} showModal={showModal} setShowModal={setShowModal} />
    </div>
  );
};

export default ViewLicense;
