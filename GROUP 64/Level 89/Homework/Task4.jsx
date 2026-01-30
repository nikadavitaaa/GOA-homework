function UsersList() {
    const users = [
        { id: 1, name: "Luka" },
        { id: 2, name: "Ana" },
        { id: 3, name: "Nika" }
    ];

    return (
        <ul>
            {users.map((user) => (
                <li key={user.id}>
                    {user.name}
                </li>
            ))}
        </ul>
    );
}

// key აუცილებელია React-ში, რადგან, React-ი იყენებს key-ს იმის გასაგებად თუ რომელი ელემენტი რომელია რენდერების შორის, თუ მონაცემები შეიცვალა, დაემატა ან წაიშალა, key ეხმარება React-ს სწორად და სწრაფად განაახლოს DOM

export default UsersList;
