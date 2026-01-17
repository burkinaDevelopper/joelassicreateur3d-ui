import { useMemo } from "react";

const useBaseUrl = () => {
 // const baseUrl = useMemo(() => "https://www.joelassicreateur3D.com/api/global-data", []);
 const baseUrl = useMemo(() => `${import.meta.env.VITE_API_URL }/api/global-data`, []);
  return baseUrl;
};

export default useBaseUrl;
