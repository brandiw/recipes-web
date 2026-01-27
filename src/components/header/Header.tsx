import "./Header.css";

function Header() {
    return (
        <>
            <div className="header-container">
                <div className="header-navigation">
                    <p>Nav</p>
                </div>
                <div className="header-auth">
                    <button>Login</button>
                </div>
            </div>
        </>
    )
}

export default Header;