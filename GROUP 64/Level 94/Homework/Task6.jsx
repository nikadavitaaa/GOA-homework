import { useState, useEffect } from "react";

function CountryInfo() {
    const [code, setCode] = useState("");
    const [country, setCountry] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!code)
        fetch(`https://restcountries.com/v3.1/alpha/${code}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Country not found");
                }
                return res.json();
            })
            .then((data) => {
                setCountry(data[0]);
                setError(null);
            })
            .catch(() => {
                setCountry(null);
                setError("Invalid country code");
            });
    }, [code]);

    return (
        <div>
            <h2>Country Info</h2>

            <input
                type="text"
                placeholder="Enter country code (ge, us, fr)"
                value={code}
                onChange={(e) => setCode(e.target.value.toLowerCase())}
            />

            {country && (
                <div>
                    <p>Name: {country.name.common}</p>
                    <p>Region: {country.region}</p>
                </div>
            )}

            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}

export default CountryInfo;
