import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);
    const [inputValue, setInputValue] = useState(0);


    const add = () => {
        setCount(prev => prev + 1);

    }

    const addByThree = () => {
        setCount(prev => prev + 1)
        setCount(prev => prev + 1)
        setCount(prev => prev + 1)
    }

    const subtract = () => {

        setCount(prev => (prev > 0 ? prev - 1 : 0));

    }

    const reset = () => {
        setCount(0);
    }

    const addMultiple = () => {

        const typed = Number(inputValue);

        setCount(prev =>
            [1, 5, 10].includes(typed)
                ? prev + typed
                : prev
        )
    }

    const subtractMultiple = () => {

        const typed = Number(inputValue);

        setCount(prev =>
            [1, 5, 10].includes(typed)
                ? prev - typed
                : prev
        )


    }




    return (
        <>
            <p>{count}</p>
            <input
                type="text"
                placeholder="Addera med: 1, 5 eller 10"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <input
                type="text"
                placeholder="subtrahera med: 1, 5 eller 10"
                onClick={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <button
                type="button"
                onClick={addMultiple}
            >Addera 1, 5 eller 10</button>
            <div>
                <button
                    type="button"
                    onClick={subtractMultiple}
                >Subtrahera 1, 5 eller 10</button>
                <button
                    type="button"
                    onClick={add}
                    placeholder="Addera"
                >Addera
                </button>
            </div>
            <div>
                <button
                    type="text"
                    onClick={addByThree}
                >
                    Addera med 3
                </button>
            </div>
            <div>
                <button
                    type="button"
                    onClick={subtract}
                    placeholder="Subtrahera"
                >
                    Subtrahera
                </button>
            </div>
            <div>
                <button
                    type="button"
                    onClick={reset}
                    placeholder="Nollställ"
                >
                    Nollställ
                </button>
            </div>
        </>
    )
}

export default Counter;