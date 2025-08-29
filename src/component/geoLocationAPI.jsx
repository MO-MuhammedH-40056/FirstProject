import React from "react";
import './geoLocation.css';

function GeoLocationAPI() {
    const [latitude, setLatitude] = React.useState('32.7221248');
    const [longitude, setLongitude] = React.useState('74.858496');
    const [response, setResponse] = React.useState(null);
    const [error, setError] = React.useState(null);

    const callApi = async (event) => {
        event.preventDefault();
        try {
            const res = await fetch("/api?LATITUDE=32.7221248&LONGITUDE=74.858496", {
                method: "POST",
                headers: {
                    "x-api-key": "YGjtkqG4l17CDyC29MHTx7OiG865pA3taHbelODV",
                    "authorizationToken": "tyK3DkD00111USXT"
                },
                body: JSON.stringify({
                    LATITUDE: 32.7221248,
                    LONGITUDE: 74.858496
                })
            });
            const data = await res.json();
            setResponse(data);
            setError(null);
        } catch (err) {
            setError("API call failed");
            setResponse(null);
        }
    };



    return (
        <div className="geo-location-container">
            <h2>GeoLocation API Example</h2>
            <form  className="form">
                <input 
                    id="latitude"
                    type="text" 
                    placeholder="Enter latitude" 
                    className="form-input" 
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    required
                />
                <input 
                    id="longitude"
                    type="text" 
                    placeholder="Enter longitude" 
                    className="form-input" 
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    required
                />
                <button type="submit" onClick={callApi} className="btn submit-btn">
                Get Current Location
                </button>
                {error && <p className="error">Error: {error}</p>}
                {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
            </form>
        </div>
    );
}
export default GeoLocationAPI;
