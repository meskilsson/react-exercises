import { useState, useEffect } from "react";

function Debounce() {

    const [debouncedQuery, setDebouncedQuery] = useState('');
    const [query, setQuery] = useState('');



    useEffect(() => {

        const timeoutId = setTimeout(() => {
            setDebouncedQuery(query);
        }, 400);

        return () => {
            clearTimeout(timeoutId);
        }

    }, [query]);

    const handleChange = (e) => {
        setQuery(e.target.value);
    };


    return(
        <>
            <input 
            type="text"
            placeholder="search..."
            value={query}
            onChange={handleChange}
            />
            <p>{query}</p>
            <p>Debounced Query: {debouncedQuery}</p>
        </>
    );
}

export default Debounce;