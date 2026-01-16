import { useState } from "react";

function Sort() {

    const [items, setItems] = useState([
        'Banan',
        'Äpple',
        'Mango',
        'Apelsin',
        'Ananas',
        'Kiwi'
    ]);


    const sortedItems = () => {
        setItems(prev => [...prev].sort());
    }

    return (
        <>
            <div>
                {items.map((item) => (
                    <span
                        key={item}
                    >
                        {item}
                    </span>
                ))}
            </div>
            <button
                type="button"
                onClick={sortedItems}
            >Sortera</button>
        </>
    );
}

export default Sort;