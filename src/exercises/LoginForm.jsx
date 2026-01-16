import { useState } from "react";

function LoginForm() {

    const [info, setInfo] = useState({
        name: "",
        email: "",
        message: ""
    })

    // const [error, setError] = useState({});

    // const validateName = (value) => {
    //     if (!value) return;
    //     return null;
    // }


    // const validateEmail = (value) => {
    //     if (!value) return;
    //     if (!value.includes('@')) return 'Ogiltlig mail.';
    //     return null;
    // }


    // const validatePassword = (value) => {
    //     if (!value) return;
    //     if (value.length < 8) return 'Måste innehålla 8 tecken.';
    //     return null;
    // }

    const handleChange = (e) => {

        const { name, value } = e.target.value;

        setInfo({
            ...info,
            [name]: value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()


    }


    return (
        <>
            <form>
                <label>Name</label>
                <input
                    type="text"
                    name="name"
                    value={info.name}
                    placeholder="Namn..."
                    onChange={handleChange}
                />

                <label>E-mail</label>
                <input
                    type="text"
                    name="email"
                    value={info.email}
                    placeholder="Email..."
                    onChange={handleChange}
                />

                <label>Password</label>
                <input
                    type="text"
                    name="password"
                    value={info.password}
                    placeholder="password..."
                    onChange={handleChange}
                />

                <button
                    type="submit"
                    onSubmit={handleSubmit}
                >Submit
                </button>
            </form>
        </>
    );
}

export default LoginForm;