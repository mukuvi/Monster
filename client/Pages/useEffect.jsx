import { useEffect, useState } from "react";
export const useFetch = (url) => {
  const [pending, setPending] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Could not fetch the data");
        } else {
          let data = await response.json();
          setData(data);
          setPending(false);
        }
      } catch (error) {
        setError(error.message);
        setPending(false);
      }
    };
    fetchData();
  }, [url]);

  return { pending, data, error };
};
