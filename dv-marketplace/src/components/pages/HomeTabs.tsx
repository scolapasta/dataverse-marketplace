import { NavLink, useLocation } from "react-router-dom";
import MarketplaceHome from "./MarketplaceHome/MarketplaceHome";
import LicensesHome from "./LicensesHome/LicensesHome";
import DvPromoCarrousel from "./MarketplaceHome/DvPromoCarrousel";

const HomeTabs = () => {
  const location = useLocation();
  const isLicenses = location.pathname === "/licenses";

  return (
    <div style={{ marginTop: "20px" }}>
      <DvPromoCarrousel />
      <div className="container-fluid" style={{ display: "flex", justifyContent: "center" }}>
        <div className="row col-xl-8 col-lg-10 col-md-12 col-sm-12 col-12 px-0">
          <ul className="nav nav-tabs mb-3 px-0 mkt-home-tabs">
            <li className="nav-item">
              <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                Tools
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/licenses" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                Licenses
              </NavLink>
            </li>
          </ul>
        </div>
      </div>

      {isLicenses ? <LicensesHome /> : <MarketplaceHome />}
    </div>
  );
};

export default HomeTabs;
