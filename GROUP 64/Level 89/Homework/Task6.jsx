function Notifications() {
    const notificationsCount = 3;

    return (
        <div>
            {
                // && ოპერატორი ამოწმებს პირველ მნიშვნელობას
                // თუ მარცხენა მხარე ჭეშმარიტია,
                // React დაარენდერებს მარჯვენა მხარეს
                // თუ მცდარია, JSX არაფერს დაარენდერებს
                notificationsCount > 0 && (
                    <p>You have new notifications</p>
                )
            }
        </div>
    );
}

export default Notifications;
