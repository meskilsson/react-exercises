import { useState, useEffect } from "react";

function FetchData() {

    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {

        const controller = new AbortController();
        const signal = controller.signal;

        const fetchPosts = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts", { signal });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setPosts(data);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message || "Något gick fel");
                }
            } finally {
                setIsLoading(false);
            }
        };

        fetchPosts();

        return () => {
            controller.abort();
        };
    }, []);

    if (isLoading) return <p>Laddar...</p>;
    if (error) return <p>Fel: {error}</p>;
    if (!posts.length) return null;

    return (
        <>
            <h2>{posts[0]?.title}</h2>
            <p>{posts[0]?.body}</p>
        </>
    );

}
export default FetchData;