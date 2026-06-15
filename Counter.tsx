// ============================================================
// CONVERSION JAVASCRIPT → TYPESCRIPT : Composant Counter
// ============================================================
//
// ÉTAPES SUIVIES :
//
// 1. Renommer le fichier .jsx → .tsx
//
// 2. Définir une interface pour les props
//    Ce composant ne reçoit aucune prop de l'extérieur.
//    On déclare quand même une interface vide (CounterProps)
//    pour respecter la signature générique de Component<P, S>.
//
// 3. Définir une interface pour le state
//    En JS, le state est un objet libre : TypeScript ne sait
//    pas ce qu'il contient. On déclare CounterState pour
//    préciser que "count" est un nombre (number).
//
// 4. Typer la classe avec Component<CounterProps, CounterState>
//    La classe hérite de React.Component en passant deux
//    génériques : <Props, State>. TypeScript peut alors
//    vérifier chaque accès à this.props et this.state.
//
// 5. Typer la méthode increment
//    On précise que la méthode ne retourne rien (void).
//    TypeScript vérifiera que setState reçoit bien un objet
//    conforme à CounterState.
//
// 6. Résultat : TypeScript signalera une erreur si on tente
//    d'écrire this.state.compteur (faute de frappe),
//    ou si setState reçoit une valeur du mauvais type.
// ============================================================

import React, { Component } from 'react';

// ÉTAPE 2 — Interface des props (vide : pas de props attendues)
interface CounterProps {}

// ÉTAPE 3 — Interface du state
// Décrit la structure de l'état interne du composant.
interface CounterState {
  count: number; // le compteur est obligatoirement un nombre
}

// ÉTAPE 4 — Classe typée avec Component<CounterProps, CounterState>
// Le premier générique = type des props
// Le second générique  = type du state
class Counter extends Component<CounterProps, CounterState> {

  // Initialisation du state avec le type CounterState
  state: CounterState = {
    count: 0,
  };

  // ÉTAPE 5 — Méthode typée : ne retourne rien (void)
  increment = (): void => {
    // TypeScript vérifie que count est bien un number ici
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Nombre : {this.state.count}</p>
        <button onClick={this.increment}>Incrémenter</button>
      </div>
    );
  }
}

export default Counter;
