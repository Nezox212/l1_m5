import {NavLink} from 'react-router-dom';
const Header = () => {
    return (
        <header className="Header">
            <ul>
                <li>
                    <NavLink to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink to="/about">About</NavLink>
                </li>


            </ul>
        </header>
    );
};

export default Header;