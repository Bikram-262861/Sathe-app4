import React from 'react';
import "./Country.css";

const Country = (props) => {
    const {flags, name, capital, population} = props.country;
    console.log(props.country);
    return (
        <div >
             <img src={flags.png} alt="" /> 
             <h1> {name.common}</h1>
             <span>Population: {population}</span>
             <h4>Capital: {capital}</h4>
        </div>
    );
};

export default Country;