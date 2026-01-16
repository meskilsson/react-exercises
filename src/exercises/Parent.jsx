import { useState } from "react";
import Child from "./Child";

function Parent() {

    const [name, setName] = useState('');
    const [inputValue, setInputValue] = useState('');



    return (
        <div>
            <Child name={name} />
            <input
                type="text"
                value={inputValue}
                placeholder="byt namn"
                onChange={(e) => setInputValue(e.target.value)}
            />

            <button
                type="button"
                onClick={() => setName(inputValue)}
            >
                Ändra namn
            </button>
        </div>
    );
}

export default Parent;