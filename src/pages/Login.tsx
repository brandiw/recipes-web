import { useNavigate } from 'react-router';
import { useUserProfileQuery } from '../api/userProfileService.ts';
import useUserProfile from '../store/useUserProfile.ts';
import Header from '../components/header/Header';
import { useState, useEffect } from 'react';
import "../App.css"

function Login() {
    const navigate = useNavigate();
    const [userId, setUserId] = useState<string | null>(null);
    const { setProfile } = useUserProfile();
    const { data: profile } = useUserProfileQuery(userId || "");

    useEffect(() => {
        if (profile) {
            setProfile({
                id: parseInt(profile.id),
                firstName: profile.firstName,
                lastName: profile.lastName,
                email: profile.email
            });
            navigate('/dashboard', { replace: true });
        }
    }, [profile, setProfile]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form submitted');
        
        // Set userId to trigger the query
        setUserId("123");
    };

    return (
        <>
            <Header />
            <h1>Login</h1>
            <h2>Please enter your login credentials.</h2>
            <div className="login-form-container">
                <form className="login-form" onSubmit={handleSubmit}>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" required />

                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" required />

                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    )
}

export default Login;