import { useState, useEffect } from "react";

function Timer() {

    const [seconds, setSeconds] = useState(0);

    const [isRunning, setIsRunning] = useState(false);



    useEffect(() => {
        if (!isRunning) return;
        const intervalId = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => {
            clearInterval(intervalId);

        }
    }, [isRunning]);


    const startTimer = () => {
        setIsRunning(true);
    }

    const resetTimer = () => {
        setIsRunning(false);
        setSeconds(0);
    }

    return (
        <>
            <p>Sekunder: {seconds}</p>

            <button
                type="button"
                onClick={startTimer}
            >
                Start
            </button>
            <button
                type="button"
                onClick={resetTimer}
            >
                Återställ
            </button>
        </>
    );
}

export default Timer;