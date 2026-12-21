import { useEffect, useState } from 'react';

export interface UserProps {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

export default function Users() {
    const [users,setUsers] = useState<UserProps[]>([]);

    useEffect(() => {
        const getUsers = async () => {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            const data = await response.json();
            setUsers(data);
        };

        getUsers();
    }, []);

    return (
        <div>
            <h1>Users</h1>

            {users.map(user => (
                <div key={user.id}>

                    <h2>{user.name}</h2>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Website: {user.website}</p>

                    <h3>Address</h3>
                    <p>{user.address.street}, {user.address.suite}</p>
                    <p>{user.address.city}, {user.address.zipcode}</p>
                    <p>Coordinates: {user.address.geo.lat}, {user.address.geo.lng}</p>

                    <h3>Company</h3>
                    <p>{user.company.name}</p>
                    <p>{user.company.catchPhrase}</p>
                    <p>{user.company.bs}</p>

                    <hr />
                </div>
            ))}
        </div>
    );
}