import { useState } from "react";

function ProductList() {

    const [items, setItems] = useState([]);
    const [inputValue, setInputValue] = useState("");



    const handleChange = (e) => {
        setInputValue(e.target.value)
    }

    const addItem = () => {
        if (!inputValue) return;
        setItems(prev => [...prev, { id: Date.now(), text: inputValue, done: false }])
    }

    const handleDelete = (id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }


    return (
        <>
            <div>
                {items.map(item => (
                    <li
                        key={item.id}
                    >
                        {item.text}
                        <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                        >
                            Ta bort
                        </button>
                    </li>
                ))}
            </div>

            <input
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder="Lägg till ett item"
            />

            <button
                type="button"
                onClick={addItem}
            >
                Lägg till item.
            </button>



        </>

    );
}

export default ProductList;