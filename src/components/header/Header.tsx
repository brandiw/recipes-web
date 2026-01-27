import { Link } from 'react-router-dom';
import "./Header.css";
import strings from '../../constants/strings.ts';
import ThemeToggle from '../util/ThemeToggle';

function Header() {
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
                    </div>
                    <div className="header-auth">
                        <button>{strings.NAV_LOGIN}</button>
                        <button>{strings.NAV_SIGNUP}</button>
                        <ThemeToggle />
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Header;