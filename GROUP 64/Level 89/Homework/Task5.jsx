function WelcomeMessage() {
    const isLoggedIn = true;

    return (
        <div>
            {
                // ternary ოპერატორის სინტაქსი:
                // condition ? valueIfTrue : valueIfFalse
                // თუ condition არის ჭეშმარიტი, ბრუნდება პირველი მნიშვნელობა
                // თუ condition არის მცდარი, ბრუნდება მეორე მნიშვნელობა
                isLoggedIn
                    ? <p>Welcome back</p>
                    : <p>Please log in</p>
            }
        </div>
    );
}

export default WelcomeMessage;
