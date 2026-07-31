import axios from "axios";
import { toast } from "react-toastify";
import type { License } from "../../../types/MarketplaceTypes";
import { useEffect, useState } from "react";

export default function useInstallLicenseFrame(
  { setShowModal }: { setShowModal?: (show: boolean) => void } = {}
) {
  const handleClose = () => setShowModal?.(false);
  const [hostnames, setHostnames] = useState<string[]>([]);

  useEffect(() => {
    const fetchHostnames = async () => {
      try {
        const response = await axios.get(
          "https://hub.dataverse.org/api/installation",
          { timeout: 5000 }
        );
        interface Installation {
          hostname: string;
        }
        const fetchedHostnames = response.data.map(
          (installation: Installation) => installation.hostname,
        );
        setHostnames((prevHostnames) => [...fetchedHostnames, "localhost:8080", ...prevHostnames]);
      } catch (error) {
        setHostnames(["localhost:8080"]);
      }
    };

    fetchHostnames();
  }, []);

  const sendData = async (
    license: License | undefined,
    formData: { hostname: string; apiToken: string; useHttps: boolean }
  ): Promise<void> => {
    if (!license) {
      toast.error("No license selected");
      return;
    }

    const hostname = formData.hostname.trim().replace(/^https?:\/\//, "").replace(/\/$/, "");
    if (!hostname || !formData.apiToken.trim()) {
      toast.error("Hostname and API token are required");
      return;
    }

    const protocol = formData.useHttps ? "https" : "http";
    const targetUrl = `${protocol}://${hostname}/api/licenses?key=${encodeURIComponent(formData.apiToken)}`;
    const safeTargetUrl = `${protocol}://${hostname}/api/licenses?key=REDACTED`;

    const licensePayload = {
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
    };

    try {
      console.info("Installing license to Dataverse:", {
        targetUrl: safeTargetUrl,
        hostname,
        useHttps: formData.useHttps,
      });
      await axios.post(targetUrl, licensePayload, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      toast.success("License installed successfully.");
      handleClose();
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const responseMessage = error.response?.data?.message || error.response?.data?.error;
        if (!error.response) {
          console.error("License install network/CORS error", {
            targetUrl: safeTargetUrl,
            message: error.message,
            code: error.code,
          });
          toast.error(
            `Network/CORS error installing License. URL: ${safeTargetUrl}. Check protocol (http/https), CORS, and reachability.`
          );
          return;
        }
        console.error("License install HTTP error", {
          targetUrl: safeTargetUrl,
          status: error.response.status,
          data: error.response.data,
        });
        toast.error(
          `Error installing License (${error.response.status}): ${responseMessage || error.message}`
        );
        return;
      }

      console.error("Unexpected license install error", error);
      toast.error(`Error installing License: ${error?.message || "Unknown error"}`);
    }
  };

  return {
    handleClose,
    hostnames,
    sendData,
  };
}
