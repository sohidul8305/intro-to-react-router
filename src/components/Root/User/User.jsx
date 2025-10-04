import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';

const User = ({ user }) => {
    const { id, name, email, phone } = user;

    // useState সবসময় component এর ভিতরে থাকতে হবে
    const [visite, setVisiteHome] = useState(false);

    const userStyle = {
        border: '2px solid yellow',
        borderRadius: '20px',
        padding: '10px',
        margin: '10px'
    };

    if (visite) {
        return <Navigate to="/" />;
    }

    return (
        <div style={userStyle}>
            <h3>{name}</h3>
            <p>Email: {email}</p>
            <p><small>Phone: {phone}</small></p>
            <Link to={`/users/${id}`}>Show Details</Link>
            <button onClick={() => setVisiteHome(true)}>Visit Home</button>
        </div>
    );
};

export default User;
