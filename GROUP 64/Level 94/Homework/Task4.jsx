import { useState, useEffect } from "react";

function WindowResize() {
    const [width, setWidth] = useState(window.innerWidth);
    useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            // cleanup გამოიძახება:
            // როცა კომპონენტი წაიშლება, ან როცა useEffect თავიდან გაეშვება.
            // ამ შემთხვევაში ვშლი event listener-ს, რომ არ დარჩეს მეხსიერებაში და არ გამოიწვიოს ბაგები
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div>
            <h2>Window width: {width}px</h2>
        </div>
    );
}

export default WindowResize;
