import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import type { License } from "../../../types/MarketplaceTypes";
import useMarketplaceApiRepo from "../../../repositories/useMarketplaceApiRepo";
import { UserContext } from "../../context/UserContextProvider";

export default function useLicensesHome(onlyMine = false, status: string | null = null) {
  const [licenses, setLicenses] = useState<License[]>([]);
  const { BASE_URL } = useMarketplaceApiRepo();
  const userContext = useContext(UserContext);

  useEffect(() => {
    const fetchLicenses = async () => {
      try {
        const url = onlyMine && userContext.user?.id
          ? `${BASE_URL}/api/users/${userContext.user.id}/licenses`
          : `${BASE_URL}/api/licenses`;

        const params = new URLSearchParams();
        if (!onlyMine) {
          if (status) params.append("status", status);
        }

        const fullUrl = params.toString() ? `${url}?${params}` : url;
        const headers = userContext.user?.accessToken
          ? { Authorization: `Bearer ${userContext.user.accessToken}` }
          : {};

        const response = await axios.get(fullUrl, { headers });
        setLicenses(response.data);
      } catch (error) {
        toast.error("Error fetching licenses");
      }
    };

    fetchLicenses();
  }, [BASE_URL, userContext.user?.id, userContext.user?.accessToken, onlyMine, status]);

  return { licenses, userContext };
}
