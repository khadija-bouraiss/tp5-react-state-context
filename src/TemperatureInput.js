function TemperatureInput({ temperature, onTemperatureChange }) {
    return (
        <input
            className="form-input"
            type="number"
            value={temperature}
            onChange={(e) => onTemperatureChange(e.target.value)}
            placeholder="0"
        />
    );
}

export default TemperatureInput;