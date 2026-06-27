import {React, useState} from "react";

function Card(props) {
        return(
            <div className="card">
                <h2 className="card-number"></h2>
                <div className="card-text-info">
                    <img className="info-icon" src="."/>
                    <h3 className="info-condition info"></h3>
                    <h3 className="info-city info"></h3>
                </div>
            </div>
        )
}

export default Card;