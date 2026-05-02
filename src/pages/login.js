import React, { useState } from 'react';

const Login = () => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');

    const handleGoogleLogin = () => {
        // Simulate Google login logic
        console.log('Google login simulated');
    };

    const handlePinChange = (e) => {
        setPin(e.target.value);
    };

    const validatePin = () => {
        if (pin === '1234') { // Example PIN
            console.log('PIN is valid');
            setError('');
            // Add additional login success logic here
        } else {
            setError('Invalid PIN. Please try again.');
        }
    };

    return (
        <div className="login-container">
            <h2>Login</h2>
            <button onClick={handleGoogleLogin}>Login with Google</button>
            <input 
                type="password" 
                value={pin} 
                onChange={handlePinChange} 
                placeholder="Enter your PIN"
            />
            <button onClick={validatePin}>Submit</button>
            {error && <p className="error-message">{error}</p>}
        </div>
    );
};

export default Login;