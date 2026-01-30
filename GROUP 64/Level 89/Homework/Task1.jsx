function UserStatus() {
    const isActive = true;

    return (
        <div>
            {/* 
            && ოპერატორი:
            თუ მარცხენა მხარე (isActive) არის ჭეშმარიტი,
            მაშინ შესრულდება მარჯვენა მხარე (<p></p>)
            თუ მცდარია — React-ი საერთოდ არაფერს დაარენდერებს
        */}
            {isActive && <p>User is active</p>}
        </div>
    );
}

export default UserStatus;
