import { useState, useContext } from 'react';
import { UtilisateurContext } from './UtilisateurContext';

function Profil() {
    const { utilisateur, setUtilisateur } = useContext(UtilisateurContext);
    const [nomInput, setNomInput] = useState('');
    const [erreur, setErreur] = useState('');

    const deconnexion = () => {
        setUtilisateur({ nom: '', connecte: false });
        setNomInput('');
        setErreur('');
    };

    const connexion = () => {
        if (nomInput.trim() === '') {
            setErreur(' Entrez un nom pour vous connecter');
            return;
        }
        setUtilisateur({ nom: nomInput, connecte: true });
        setErreur('');
    };

    return (
        <div>
            {utilisateur.connecte ? (
                <div className="profil-connecte">
                    <div className="profil-avatar">
                        {utilisateur.nom.charAt(0).toUpperCase()}
                    </div>
                    <div className="profil-info" style={{ flex: 1 }}>
                        <p>{utilisateur.nom}</p>
                        <span> Connecté</span>
                    </div>
                    <button className="btn btn-outline" onClick={deconnexion}>
                        🔓 Déconnexion
                    </button>
                </div>
            ) : (
                <div className="profil-deconnecte">
                    <p style={{ marginBottom: '16px' }}>🔒 Veuillez vous connecter</p>
                    <div className="form-group">
                        <input
                            className="form-input"
                            type="text"
                            value={nomInput}
                            onChange={(e) => setNomInput(e.target.value)}
                            placeholder="Entrez votre nom"
                            onKeyDown={(e) => e.key === 'Enter' && connexion()}
                        />
                        {erreur && <p className="message-erreur">{erreur}</p>}
                    </div>
                    <button className="btn" onClick={connexion}>
                        🔐 Se connecter
                    </button>
                </div>
            )}
        </div>
    );
}

export default Profil;