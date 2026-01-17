import { useState, useEffect } from "react";

function MoreFetch() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchImgs = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/albums/1/photos",
          { signal: signal },
        );
        if (!response.ok)
          throw new Error(`HTTP error, status ${response.status}`);
        const data = await response.json();
        setItems(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Något gick fel");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchImgs();

    return () => {
        controller.abort();
    };
  }, []);

  if(isLoading) return <p>Laddar...</p>
  if(error) return <p>Fel: {error}</p>
  


  return (
    <>
      <div className="cont">

        <p>Bilder</p>
            {items.map((item) => (
  <div key={item.id}>
    <h2>{item.title}</h2>
    <img src={item.url} alt={item.title} />
    <img src={item.thumbnailUrl} alt={`${item.title} thumbnail`} />
  </div>
))}

        </div>
      
    </>
  );
}

export default MoreFetch;
