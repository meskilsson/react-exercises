import { useState } from "react";

function ProfileCard() {

    const [user, setUser] = useState({
        name: "",
        age: 0
    });


    const nameChange = () => {
        setUser({ ...user, name: "Mattias" });
    }
    const ageChange = () => {
        setUser({ ...user, age: user.age + 1 })
    }



    return (
        <>
            <div>
                <span>
                    Namn: {user.name}
                    Ålder: {user.age}
                </span>
                <button
                    type="button"
                    onClick={nameChange}

                >
                    klicka: namn
                </button>
            </div>
            <div>
                <button
                    type="button"
                    onClick={ageChange}

                >
                    klicka: ålder
                </button>
            </div>
        </>
    );
}

export default ProfileCard;