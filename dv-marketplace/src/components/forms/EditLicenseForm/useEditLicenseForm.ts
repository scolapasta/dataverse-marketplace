import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import type { License, LicenseManifest } from "../../../types/MarketplaceTypes";
import { UserContext } from "../../context/UserContextProvider";
import useMarketplaceApiRepo from "../../../repositories/useMarketplaceApiRepo";

export default function useEditLicenseForm() {
  const [license, setLicense] = useState<License | undefined>();
  const { id } = useParams();
  const navigate = useNavigate();
  const userContext = useContext(UserContext);
  const { BASE_URL } = useMarketplaceApiRepo();

  useEffect(() => {
    const fetchLicense = async () => {
      try {
        const headers = userContext.user?.accessToken
          ? { Authorization: `Bearer ${userContext.user.accessToken}` }
          : {};
        const response = await axios.get(`${BASE_URL}/api/licenses/${id}`, { headers });
        setLicense(response.data as License);
      } catch (error) {
        toast.error("Error fetching license");
      }
    };

    fetchLicense();
  }, [id, BASE_URL, userContext.user?.accessToken]);

  const saveLicense = async (
    marketplace: { name: string; description: string },
    manifest: LicenseManifest,
    successMessage: string
  ): Promise<boolean> => {
    const payload = {
      name: marketplace.name,
      shortDescription: marketplace.description,
      manifestName: manifest.name || marketplace.name,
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
      return false;
    }

    try {
      await axios.put(`${BASE_URL}/api/licenses/${id}`, payload, {
        headers: {
          Authorization: `Bearer ${userContext.user?.accessToken || ""}`,
          "Content-Type": "application/json",
        },
      });
      toast.success(successMessage);
      setLicense((prev) => (prev ? { ...prev, ...payload } : prev));
      return true;
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.response?.data?.detail || "Error updating license");
      return false;
    }
  };

  const handleMarketplaceSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
    manifest: LicenseManifest
  ) => {
    event.preventDefault();
    const form = event.currentTarget;

    await saveLicense(
      {
        name: (form.elements.namedItem("name") as HTMLInputElement).value,
        description: (form.elements.namedItem("description") as HTMLTextAreaElement).value,
      },
      manifest,
      "Marketplace info updated"
    );
  };

  const handleManifestSave = async (
    manifest: LicenseManifest,
    marketplaceData: { name: string; description: string }
  ): Promise<boolean> => {
    return saveLicense(marketplaceData, manifest, "Manifest updated");
  };

  const handleDelete = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this license?");
    if (!confirmed) return;

    try {
      await axios.delete(`${BASE_URL}/api/licenses/${id}`, {
        headers: {
          Authorization: `Bearer ${userContext.user?.accessToken || ""}`,
        },
      });
      toast.success("License deleted");
      navigate("/licenses");
    } catch (error) {
      toast.error("Error deleting license");
    }
  };

  const handlePublish = async () => {
    try {
      await axios.put(`${BASE_URL}/api/licenses/${id}/publish`, {}, {
        headers: {
          Authorization: `Bearer ${userContext.user?.accessToken || ""}`,
        },
      });
      setLicense((prev) => (prev ? { ...prev, status: "public" } : prev));
      toast.success("License is now public");
    } catch (error) {
      toast.error("Error publishing license");
    }
  };

  const handleUnpublish = async () => {
    try {
      await axios.put(`${BASE_URL}/api/licenses/${id}/unpublish`, {}, {
        headers: {
          Authorization: `Bearer ${userContext.user?.accessToken || ""}`,
        },
      });
      setLicense((prev) => (prev ? { ...prev, status: "draft" } : prev));
      toast.success("License reverted to draft");
    } catch (error) {
      toast.error("Error reverting license to draft");
    }
  };

  return {
    license,
    userContext,
    handleMarketplaceSubmit,
    handleManifestSave,
    handleDelete,
    handlePublish,
    handleUnpublish,
  };
}
