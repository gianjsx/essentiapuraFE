import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPerfums = async () => {
      try {
        const api = await fetch(url);
        const data = await api.json();
        if (!data) {
          setLoading(false);
          return setData(false);
        }
        if (data.status === "falure") {
          console.log("custom Hook: error fetching");
          return setData(false);
        }
        setData(data);
      } catch (error) {
        console.log("custom Hook: error fetching");
        setLoading(false);
        return setData(false);
      }
    };
    getPerfums();
    setLoading(false);
  }, [url]);
  return { data, loading };
};

export default useFetch;
