import { useState } from 'react';

function FormulaireInscription() {
    const [nom, setNom] = useState('');
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [erreurs, setErreurs] = useState({});
    const [succes, setSucces] = useState(false);

    const valider = () => {
        const e = {};
        if (nom.trim() === '') e.nom = ' Le nom est obligatoire';
        if (email.trim() === '') e.email = ' L\'email est obligatoire';
        if (motDePasse.length < 6) e.motDePasse = ' Minimum 6 caractères';
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const err = valider();
        if (Object.keys(err).length > 0) {
            setErreurs(err);
            setSucces(false);
            return;
        }
        setErreurs({});
        setSucces(true);
    };

    return (
        <form onSubmit={handleSubmit}>
            {succes && (
                <div className="message-succes">
                    Inscription réussie ! Bienvenue {nom} !
                </div>
            )}
            <div className="form-group">
                <label>Nom</label>
                <input className={`form-input ${erreurs.nom ? 'input-erreur' : ''}`}
                    type="text" value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Votre nom" />
                {erreurs.nom && <p className="message-erreur">{erreurs.nom}</p>}
            </div>
            <div className="form-group">
                <label>Email</label>
                <input className={`form-input ${erreurs.email ? 'input-erreur' : ''}`}
                    type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre email" />
                {erreurs.email && <p className="message-erreur">{erreurs.email}</p>}
            </div>
            <div className="form-group">
                <label>Mot de passe</label>
                <input className={`form-input ${erreurs.motDePasse ? 'input-erreur' : ''}`}
                    type="password" value={motDePasse}
                    onChange={(e) => setMotDePasse(e.target.value)}
                    placeholder="Minimum 6 caractères" />
                {erreurs.motDePasse && (
                    <p className="message-erreur">{erreurs.motDePasse}</p>
                )}
            </div>
            <button type="submit" className="btn">S'inscrire</button>
        </form>
    );
}

export default FormulaireInscription;