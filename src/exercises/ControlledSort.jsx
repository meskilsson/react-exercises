import { useState } from "react";


function ControlledSort() {


    const names = [
        "Emma",
        "Lucas",
        "Olivia",
        "Noah",
        "Ella",
        "William",
        "Maja",
        "Elias",
        "Alva",
        "Leo"
    ];

    const [query, setQuery] = useState('');


    const onQuery = (e) => {
        setQuery(e.target.value)
    }

    const filteredNames = names.filter(name =>
        name.toLowerCase().includes(query.toLowerCase())
    );


    return (
        <>
            <span>
                {filteredNames.map(name => (
                    <span key={name}>
                        {name}
                    </span>
                ))}
            </span>
            <input
                type="text"
                value={query}
                onChange={onQuery}
                placeholder="sök..."
            />

        </>
    );
}

export default ControlledSort;