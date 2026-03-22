import { useRef } from 'react';

function FormulaireNonControle() {
    const nomRef = useRef();
    const emailRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Nom : ${nomRef.current.value}, Email : ${emailRef.current.value}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Nom</label>
                <input className="form-input" type="text"
                    ref={nomRef} placeholder="Votre nom" />
            </div>
            <div className="form-group">
                <label>Email</label>
                <input className="form-input" type="email"
                    ref={emailRef} placeholder="Votre email" />
            </div>
            <button type="submit" className="btn">Envoyer</button>
        </form>
    );
}

export default FormulaireNonControle;