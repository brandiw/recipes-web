import "./Header.css";
import strings from '../../constants/strings.ts';
import ThemeToggle from '../util/ThemeToggle';

function Header() {
    return (
        <>
            <header>
                <nav className="header-container">
                    <div className="header-navigation">
                        <button>{strings.NAV_HOME}</button>
                        <button>{strings.NAV_ABOUT}</button>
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