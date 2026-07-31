import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import type { License } from "../../../types/MarketplaceTypes";
import useMarketplaceApiRepo from "../../../repositories/useMarketplaceApiRepo";
import { UserContext } from "../../context/UserContextProvider";

export default function useViewLicense() {
  const [showModal, setShowModal] = useState(false);
  const { id } = useParams();
  const [license, setLicense] = useState<License | undefined>();
  const userContext = useContext(UserContext);
  const { BASE_URL } = useMarketplaceApiRepo();

  const downloadLicense = (): void => {
    if (!license) {
      return;
    }
    const blob = new Blob([JSON.stringify({
      name: license.manifestName || license.name,
      uri: license.uri,
      shortDescription: license.manifestDescription || "",
      iconUrl: license.iconUrl,
      active: license.active,
      sortOrder: license.sortOrder,
      rightsIdentifier: license.rightsIdentifier,
      rightsIdentifierScheme: license.rightsIdentifierScheme,
      schemeUri: license.schemeUri,
      languageCode: license.languageCode,
    }, null, 2)], { type: "application/json" });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${license.name || "license"}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return {
    showModal,
    setShowModal,
    id,
    license,
    setLicense,
    userContext,
    BASE_URL,
    downloadLicense,
  };
}
