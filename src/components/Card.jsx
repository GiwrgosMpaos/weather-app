import {React, useState} from "react";

function Card(props) {
        return(
            <div className="card">
                <h2 className="card-number">{props.number}</h2>
                <div className="card-text-info">
                    {props.icon && ( typeof props.icon === "string"
                    ? <img className="info-icon" src={props.icon} alt="Weather icon" />
                    : <div className="info-icon">{props.icon}</div>
                    )}
                    <h3 className="info-condition">{props.condition}</h3>
                </div>
            </div>
            )
}

export default Card;