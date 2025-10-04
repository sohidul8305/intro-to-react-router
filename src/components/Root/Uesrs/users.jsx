import React from 'react';
import { useLoaderData } from 'react-router';
import User from '../User/User';

const users = () => {

    const users = useLoaderData();
    console.log(users);
    return (
        <div>
            <h2>This is userd page</h2>
            <div>
                {
                    users.map(user => <User key={user.id} user={user}></User>)
                }
            </div>
        </div>
    );
};

export default users;