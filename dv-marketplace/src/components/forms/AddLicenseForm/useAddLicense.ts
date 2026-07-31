import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { UserContext } from "../../context/UserContextProvider";
import useMarketplaceApiRepo from "../../../repositories/useMarketplaceApiRepo";
import type { LicenseManifest } from "../../../types/MarketplaceTypes";

export default function useAddLicense() {
  const userContext = useContext(UserContext);
  const jwtToken = userContext.user ? userContext.user.accessToken : "";
  const { BASE_URL } = useMarketplaceApiRepo();
  const navigate = useNavigate();

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
    manifest: LicenseManifest
  ) => {
    event.preventDefault();
    const form = event.currentTarget;

    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      shortDescription: (form.elements.namedItem("description") as HTMLTextAreaElement).value,
      manifestName: manifest.name || (form.elements.namedItem("name") as HTMLInputElement).value,
      manifestDescription: manifest.shortDescription,
      uri: manifest.uri,
      iconUrl: manifest.iconUrl,
      active: manifest.active,
      sortOrder: manifest.sortOrder,
      rightsIdentifier: manifest.rightsIdentifier,
      rightsIdentifierScheme: manifest.rightsIdentifierScheme,
      schemeUri: manifest.schemeUri,
      languageCode: manifest.languageCode,
    };

    if (!payload.uri || !payload.manifestName) {
      toast.error("License manifest name and URI are required");
      return;
    }

    try {
      await axios.post(`${BASE_URL}/api/licenses`, payload, {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
          "Content-Type": "application/json",
        },
      });
      toast.success("License added successfully");
      navigate("/licenses");
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.response?.data?.detail || "An error occurred");
    }
  };

  return {
    handleSubmit,
  };
}
