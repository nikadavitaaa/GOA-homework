import React, { useState, useEffect } from "react";

function Slides({ slides }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        try {
            if (!slides) throw new Error("Slides data is missing");
            if (slides.length === 0) setError("No slides available");
            else setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    }, [slides]);

    const handleRestart = () => setCurrentIndex(0);
    const handlePrev = () => currentIndex > 0 && setCurrentIndex(currentIndex - 1);
    const handleNext = () => currentIndex < slides.length - 1 && setCurrentIndex(currentIndex + 1);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <>
            <div>{slides[currentIndex]}</div>
            <button onClick={handleRestart} disabled={currentIndex === 0}>Restart</button>
            <button onClick={handlePrev} disabled={currentIndex === 0}>Prev</button>
            <button onClick={handleNext} disabled={currentIndex === slides.length - 1}>Next</button>
            <div>Slide {currentIndex + 1} / {slides.length}</div>
        </>
    );
}
export default Slides