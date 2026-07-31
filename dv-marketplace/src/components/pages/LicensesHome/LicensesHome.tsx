import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CardDeck from "../../UI/CardDeck";
import useLicensesHome from "./useLicensesHome";

const LicensesHome = () => {
  const [onlyMine, setOnlyMine] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const { licenses, userContext } = useLicensesHome(onlyMine, selectedStatus);
  const isLoggedIn = !!userContext.user;
  const isAdmin = userContext.user?.roles.includes("ADMIN");
  const hasFilters = selectedStatus !== null;

  useEffect(() => {
    if (!isAdmin && selectedStatus !== null) {
      setSelectedStatus(null);
    }
  }, [isAdmin, selectedStatus]);

  return (
    <>
      <div className="container-fluid" style={{ display: "flex", justifyContent: "center" }}>
        <div className="col-xl-8 col-lg-10 col-md-12 col-sm-12 col-12" style={{ display: "flex", justifyContent: "space-between", marginTop: "10px", minHeight: "25px", gap: "15px" }}>
          <div style={{ display: "flex", gap: "15px" }}>
            {isLoggedIn && (
              <label>
                <input
                  type="checkbox"
                  checked={onlyMine}
                  onChange={(e) => {
                    setOnlyMine(e.target.checked);
                    if (e.target.checked) {
                      setSelectedStatus(null);
                    }
                  }}
                  disabled={hasFilters}
                />
                &nbsp;Show only my licenses
              </label>
            )}
          </div>

          <div style={{ display: "flex", gap: "15px" }}>
            {isAdmin && (
              <select
                value={selectedStatus || ""}
                onChange={(e) => {
                  setSelectedStatus(e.target.value || null);
                  if (e.target.value) setOnlyMine(false);
                }}
                disabled={onlyMine}
              >
                <option value="">All Status</option>
                <option value="draft">Draft</option>
                <option value="public">Public</option>
              </select>
            )}
          </div>
        </div>
      </div>

      <CardDeck>
        {licenses.map((license) => (
          <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-2 px-0" key={license.id}>
            <Link to={`/licenses/view/${license.id}`} className="text-decoration-none">
              <div className="card h-100">
                <div className="card-header">
                  <h5 className="tumbnail-title">
                    {license.name}
                    {license.status === "draft" && <span className="badge bg-warning text-dark ms-2" style={{ fontSize: "0.5em", verticalAlign: "middle" }}>DRAFT</span>}
                  </h5>
                </div>
                {license.iconUrl && (
                  <img src={license.iconUrl} alt={license.name} className="rounded-2 p-2" style={{ maxHeight: "120px", objectFit: "contain" }} />
                )}
                <div className="card-body">
                  <p className="card-text">{license.shortDescription.length > 100 ? `${license.shortDescription.substring(0, 100)}...` : license.shortDescription}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </CardDeck>
    </>
  );
};

export default LicensesHome;
