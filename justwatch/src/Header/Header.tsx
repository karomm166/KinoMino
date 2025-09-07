import React from "react";
import "../styles/Header.css";

const Header: React.FC = () => {
    return (
        <div className="headerDiv">
            <div className="justKinoDiv">
                <img src="/Img/justkino.png" alt="Just Kino Logo" className="justkino" />
            </div>
            <div>
                <h1 className="text">Available in the following countries</h1>
            </div>
        </div>
    )
}

export default Header;