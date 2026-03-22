import { useState } from 'react';

function FormulaireControle() {
    const [nom, setNom] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Nom : ${nom}, Email : ${email}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Nom</label>
                <input className="form-input" type="text" value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Votre nom" />
            </div>
            <div className="form-group">
                <label>Email</label>
                <input className="form-input" type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre email" />
            </div>
            <button type="submit" className="btn">Envoyer</button>
        </form>
    );
}

export default FormulaireControle;