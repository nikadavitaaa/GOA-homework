import { useState, useEffect } from "react";

function RandomDog() {
    const [dogImage, setDogImage] = useState(null);

    useEffect(() => {
        fetch("https://dog.ceo/api/breeds/image/random")
            .then((res) => res.json())
            .then((data) => {
                setDogImage(data.message);
            })
            .catch((error) => {
                console.log("Error fetching dog image:", error);
            });
    }, []);

    return (
        <div>
            <h2>Random Dog 🐕</h2>
            {dogImage ? (
                <img src={dogImage} alt="Random dog" width="300" />
            ) : (
                <p>Loading</p>
            )}
        </div>
    );
}

export default RandomDog;
