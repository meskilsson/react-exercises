import { useState } from "react";

function FetchMeteo() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async () => {
        if (!city.trim()) {
            setError("Skriv en stad.");
            return;
        }

        const controller = new AbortController();
        const signal = controller.signal;

        setIsLoading(true);
        setError(null);
        setWeather(null);

        try {
            const geoRes = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
                    city.trim()
                )}&count=1&language=sv&format=json`,
                { signal }
            );

            if (!geoRes.ok) throw new Error(`Geocoding fel: ${geoRes.status}`);

            const geoData = await geoRes.json();

            const first = geoData?.results?.[0];
            if (!first) {
                throw new Error("Hittade ingen stad med det namnet.");
            }

            const { latitude, longitude, name, country } = first;

            const weatherRes = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&timezone=auto`,
                { signal }
            );

            if (!weatherRes.ok) throw new Error(`Väder-fel: ${weatherRes.status}`);

            const weatherData = await weatherRes.json();

            setWeather({ meta: { name, country, latitude, longitude }, data: weatherData });
        } catch (err) {
            if (err.name !== "AbortError") {
                setError(err.message || "Något gick fel");
            }
        } finally {
            setIsLoading(false);
        }

        return () => controller.abort();
    };

    return (
        <>
            <div className="search-cont">
                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Sök på stad..."
                />
                <button type="button" onClick={handleSearch} disabled={isLoading}>
                    Sök
                </button>
            </div>

            {isLoading && <p>Laddar...</p>}
            {error && <p>Fel: {error}</p>}

            {weather?.data?.hourly?.temperature_2m && (
                <div>
                    <h2>
                        {weather.meta.name} {weather.meta.country ? `(${weather.meta.country})` : ""}
                    </h2>
                    <p>Första timmens temperatur: {weather.data.hourly.temperature_2m[0]}°C</p>
                </div>
            )}
        </>
    );
}

export default FetchMeteo;
