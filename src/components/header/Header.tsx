import { Link } from 'react-router-dom';
import "./Header.css";
import strings from '../../constants/strings.ts';
import ThemeToggle from '../util/ThemeToggle';
import useUserProfile from '../../store/useUserProfile.ts';

function Header() {
    const userProfile = useUserProfile((state) => state.profile);
    const setProfile = useUserProfile((state) => state.setProfile);
    const clearProfile = useUserProfile((state) => state.clearProfile);

    return (
        <>
            <header>
                <nav className="header-container">
                    <div className="header-navigation">
                        <Link to="/">
                            <button>{strings.NAV_HOME}</button>
                        </Link>
                        <Link to="/about">
                            <button>{strings.NAV_ABOUT}</button>
                        </Link>
                        <Link to="/blog">
                            <button>{strings.NAV_BLOG}</button>
                        </Link>
                    </div>
                    <div className="header-auth">
                        {userProfile ? (
                            <>
                                <span className="welcome-text">{`${strings.NAV_WELCOME}, ${userProfile.firstName}`}</span>
                                <Link to="/dashboard">
                                    <button>{strings.NAV_DASHBOARD}</button>
                                </Link>
                                <button onClick={() => clearProfile()}>{strings.NAV_LOGOUT}</button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => setProfile({ id: 123, firstName: "John", lastName: "Doe", email: "jdoe@email.com"})}>{strings.NAV_SIGNUP}</button>
                                <Link to="/login">
                                    <button>{strings.NAV_LOGIN}</button>
                                </Link>
                            </>
                        )}
                        <ThemeToggle />
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Header;