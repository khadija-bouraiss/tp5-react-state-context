import { useState } from 'react';
import { UtilisateurContext } from './UtilisateurContext';
import FormulaireControle from './FormulaireControle';
import FormulaireNonControle from './FormulaireNonControle';
import TemperatureConvertor from './TemperatureConvertor';
import Profil from './Profil';
import FormulaireInscription from './FormulaireInscription';
import './App.css';

function App() {
  const [utilisateur, setUtilisateur] = useState({
    nom: 'Alice',
    connecte: true
  });

  return (
    <UtilisateurContext.Provider value={{ utilisateur, setUtilisateur }}>
      <div>
        <div className="app-header">
          <h1> TP5 — Gestion de l'état React</h1>
          <p>Formulaires • Contexte • Lifting State Up</p>
        </div>
        <div className="contenu">

          <div className="card">
            <h2 className="card-titre">📋 Formulaire Contrôlé</h2>
            <FormulaireControle />
          </div>

          <div className="card">
            <h2 className="card-titre">📄 Formulaire Non-Contrôlé</h2>
            <FormulaireNonControle />
          </div>

          <div className="card">
            <h2 className="card-titre">🌡️ Convertisseur de Température</h2>
            <TemperatureConvertor />
          </div>

          <div className="card">
            <h2 className="card-titre">👤 Profil Utilisateur</h2>
            <Profil />
          </div>

          <div className="card">
            <h2 className="card-titre">📝 Formulaire d'Inscription</h2>
            <FormulaireInscription />
          </div>

        </div>
      </div>
    </UtilisateurContext.Provider>
  );
}

export default App;