import { useState } from 'react';
import TemperatureInput from './TemperatureInput';

function TemperatureConvertor() {
    const [celsius, setCelsius] = useState('');
    const [fahrenheit, setFahrenheit] = useState('');

    const handleCelsiusChange = (v) => {
        setCelsius(v);
        setFahrenheit(v ? ((parseFloat(v) * 9) / 5 + 32).toFixed(1) : '');
    };

    const handleFahrenheitChange = (v) => {
        setFahrenheit(v);
        setCelsius(v ? (((parseFloat(v) - 32) * 5) / 9).toFixed(1) : '');
    };

    const getMessage = () => {
        if (!celsius) return '';
        const t = parseFloat(celsius);
        if (t < 0) return ' Il fait très froid !';
        if (t < 15) return ' Prends une veste !';
        if (t < 25) return ' Température agréable !';
        if (t < 35) return ' Il fait chaud !';
        return ' Canicule !';
    };

    return (
        <div>
            <div className="temp-container">
                <div className="temp-group">
                    <label>Celsius °C</label>
                    <TemperatureInput
                        temperature={celsius}
                        onTemperatureChange={handleCelsiusChange}
                    />
                </div>
                <span className="temp-arrow">⇄</span>
                <div className="temp-group">
                    <label>Fahrenheit °F</label>
                    <TemperatureInput
                        temperature={fahrenheit}
                        onTemperatureChange={handleFahrenheitChange}
                    />
                </div>
            </div>
            {getMessage() && (
                <div className="temp-message">{getMessage()}</div>
            )}
        </div>
    );
}

export default TemperatureConvertor;