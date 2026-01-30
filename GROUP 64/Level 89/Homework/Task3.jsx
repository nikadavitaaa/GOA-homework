function NumbersExample() {
    const numbers = [1, 2, 3, 4, 5];

    return (
        <ul>
            {numbers.map((num) => (
                <li key={num}>
                    {num % 2 === 0 ? num * 2 : num}
                </li>
            ))}
        </ul>
    );
}

// map() JSX-ში გამოიყენება მასივის თითოეული ელემენტის გარდასაქმნელად ახალ JSX ელემენტად, გვიბრუნდება ახალი მასივი, რომელიც React-ს შეუძლია პირდაპირ დაარენდეროს, მოკლედ რომ ვთქვა, map() რაც მე მისწავლია ყველგან იგივეა


export default NumbersExample;

