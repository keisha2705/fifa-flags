import { useState } from 'react';
import countryList from './countries.json';
 import './index.css'; 


function CountryDropdown() {
 
  const [pickcountry]= useState(countryList)
  const [selectedCountry, setSelectedCountry] = useState('');

  const handleChange = (event) => {
    setSelectedCountry(event.target.value);
  };

  return (
    <div className="drop">
    
      <select className="border" onChange={handleChange} value={selectedCountry}>
        <option value="">Select a country</option>
        {pickcountry.map((countries) => (
          <option key={countries.name} value={countries.flagUrl}>
            {countries.name}
          </option>
        ))}
      </select>

  
      {selectedCountry && (
        <div className="flag-box">
          <img 
            src={selectedCountry} 
            alt="Country flag" 
            className="country-flag"
          />
        </div>
      )}
    </div>
  );
}

export default CountryDropdown;
