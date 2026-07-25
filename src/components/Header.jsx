import React from "react";

function Header(props) {
    return(
    props.city === undefined ?
    <div className="header">
        <h1>LEARN YOUR <span className="weather-tag">WEATHER</span></h1>
    </div>
    : <div className="header">
        <h1>WEATHER IN <span className="weather-tag">{props.city.toUpperCase()}</span></h1>
    </div>
    )
}

export default Header;