import { useState } from 'react';

function CounterTwo() {

    const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);
    const [history, setHistory] = useState([]);



    const add = () => {
        setCount(prev => {
            const nextCount = prev + step;
            setHistory(prevHistory => [...prevHistory, nextCount]);
            return nextCount;
        });
    }

    const subtract = () => {
        setCount(prev => {
            const nextCount = prev - step;
            setHistory(prevHistory => [...prevHistory, nextCount]);
            return nextCount;
        });
    }

    const reset = () => {
        setCount(0)
        setHistory([0]);
        return [0];
    }

    const undo = () => {
        setHistory(prev => {

            if (prev.length === 0) return prev;

            const newHistory = prev.slice(0, -1);
            const newCount = newHistory[newHistory.length - 1] ?? 0;

            setCount(newCount)

            return newHistory;
        });
    }



    const handleChange = (e) => {

        const inputValue = e.target.value.trim();
        const numberValue = Number(inputValue);

        if (isNaN(numberValue)) return;
        if (numberValue <= 0) return;

        setStep(numberValue);
    }

    return (
        <>
            <p>{count}</p>
            <ul>
                {history.map((x, i) => (
                    <li
                        key={i}
                    >
                        {x}
                    </li>
                ))}
            </ul>
            <div className="cont">
                <input
                    type="text"
                    value={step}
                    onChange={handleChange}
                    placeholder="step..."
                />

                <button
                    type="button"
                    onClick={add}
                >
                    Addera
                </button>
                <button
                    type="button"
                    onClick={subtract}
                >
                    Subtrahera
                </button>
                <button
                    type="button"
                    onClick={reset}
                >
                    Rensa
                </button>
                <button
                    type="button"
                    onClick={undo}
                >
                    Gå Tillbaka
                </button>
            </div>
        </>
    );
}

export default CounterTwo;