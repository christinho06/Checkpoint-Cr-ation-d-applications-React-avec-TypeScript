// ============================================================
// CONVERSION JAVASCRIPT → TYPESCRIPT : Composant Greeting
// ============================================================
//
// ÉTAPES SUIVIES :
//
// 1. Renommer le fichier .jsx → .tsx
//    TypeScript exige l'extension .tsx pour les fichiers
//    qui contiennent du JSX.
//
// 2. Définir une interface pour les props
//    En JS, les props ne sont pas typées : n'importe quelle
//    valeur peut être passée sans erreur.
//    En TS, on déclare une interface qui liste chaque prop
//    avec son type exact. Ici "name" doit être une string.
//
// 3. Typer le composant avec React.FC<GreetingProps>
//    React.FC (Function Component) indique à TypeScript que
//    cette fonction est un composant React. Le générique
//    <GreetingProps> lui dit quelles props attendre.
//
// 4. Résultat : TypeScript signalera une erreur si on appelle
//    <Greeting /> sans passer "name", ou si on passe un nombre
//    à la place d'une chaîne de caractères.
// ============================================================

import React from 'react';

// ÉTAPE 2 — Interface des props
// Déclare la forme exacte des données attendues par le composant.
interface GreetingProps {
  name: string; // "name" est obligatoire et doit être une chaîne
}

// ÉTAPE 3 — Composant typé avec React.FC<GreetingProps>
// La syntaxe générique <GreetingProps> relie le composant
// à l'interface définie ci-dessus.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Bonjour, {name} !</div>;
};

export default Greeting;
