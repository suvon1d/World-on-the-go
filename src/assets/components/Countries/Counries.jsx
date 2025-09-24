import { use, useState} from 'react';
import Country from '../Country/Country';
import './countries.css'


const Counries = ({countriesPromise}) => {
    const [visitedCountries, setVisitedCountries] = useState([]);
    const [addedFlags, setAddedFlags] = useState([])
    const handelVisitedCountries = (country) => {
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries)
    }

    const handelAddedFlags = (flags) =>{
        const newAddedFlags = [...addedFlags,flags];
        setAddedFlags(newAddedFlags)
    }
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    return (
        <div>
            <h2>Total Country:{countries.length}</h2>
            <h3>Total visited countries:{visitedCountries.length} </h3>
            <h3>Added Flags:{addedFlags.length} </h3>
            <ol>
                {
                    visitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>
            <div className='added-flags'>
                {
                    addedFlags.map((flags, index) => <img src={flags} key={index}></img>)
                }
            </div>
            <div className='countries'>
                {
                countries.map(country => <Country key={country.cca3.cca3} country={country} handelVisitedCountries = {handelVisitedCountries}
                handelAddedFlags = {handelAddedFlags}></Country>)
            }
            </div>
        </div>
    );
};

export default Counries;