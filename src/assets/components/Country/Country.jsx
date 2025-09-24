import React, { useState } from 'react';
import './county.css'

const Country = ({country, handelVisitedCountries, handelAddedFlags}) => {
    const [visited, setVisited] = useState(false)
    const handelVisited = () =>{
        if(visited){
            setVisited(false)
        }
        else{
            setVisited(true)
        }

        // handelVisitedCountries

        handelVisitedCountries(country)
    }

    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name:{country.name.common} </h3>
            <p>population:{country.population.population}</p>
            <p>Area:{country.area.area}
                {country.area.area > 300000 ? ' Big Country ' : ' Small Country '}
            </p>
            <button onClick={handelVisited}>
                {
                    visited ? 'visited' : 'Not Visited'
                }
            </button>
            <button onClick={()=> handelAddedFlags(country?.flags?.flags?.png)}>Added Flags</button>
        </div>
    );
};

export default Country;