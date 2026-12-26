import { useEffect, useState } from "react";
import { getFarmData } from "./farmApi";

function useFarmData(endpoint, refreshInterval = 5000) {
  const [farmData, setFarmData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!endpoint) return;

    let isActive = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getFarmData(endpoint);

        if (isActive) {
          setFarmData(data);
          setError("");
        }
      } catch (err) {
        if (isActive) {
          setError(err.message);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchData();

    const intervalId = setInterval(fetchData, refreshInterval);

    return () => {
      isActive = false;
      clearInterval(intervalId);
    };
  }, [endpoint, refreshInterval]);

  return { farmData, loading, error };
}

export default useFarmData;