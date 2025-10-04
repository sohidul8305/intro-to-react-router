import React, { use } from 'react';
import User from '../User/User';

const Users2 = ({ userspromise }) => {
    const users = use(userspromise);
    console.log('users 2 suspense data load', users)
    return (
        <div>
            <h2>This is users 2 page</h2>
            <div>
                {
                    users.map(user => <User key={user.id} user={user}></User>)
                }
            </div>
        </div>
    );
};

export default Users2;