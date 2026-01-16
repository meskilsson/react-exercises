import { useState } from "react";

function ToggleText() {

    const [isVisible, setIsVisible] = useState(false);
    const message = "Hello";

    const handleChange = () => {
        setIsVisible(prev => !prev);
    }



    return (
        <>
            <div>
                <span>
                    {isVisible ? `${message}` : ""}
                </span>
                <button
                    type="button"
                    onClick={handleChange}
                >
                    show/hide
                </button>
            </div>
        </>
    );
}

export default ToggleText;