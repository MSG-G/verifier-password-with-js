# Vérificateur de Mot de Passe

Un validateur de mot de passe interactif créé avec HTML, CSS et JavaScript.

## Description

Cette application vérifie la force d'un mot de passe en temps réel en validant plusieurs critères essentiels de sécurité :

- ✓ Une lettre minuscule
- ✓ Une lettre majuscule
- ✓ Un chiffre
- ✓ Minimum 8 caractères

## Fonctionnalités

- **Validation en temps réel** : Affiche les critères validés au fur et à mesure que l'utilisateur tape
- **Interface intuitive** : La boîte de message s'affiche au focus sur le champ de mot de passe et disparaît au blur
- **Feedback visuel** : Les critères validés passent de "invalid" à "valid" avec des styles CSS distincts
- **Responsive** : Interface adaptée pour fonctionner sur différentes tailles d'écran

## Structure du Projet

```
verificateur-de-mot-de-passe/
├── index.html      # Structure HTML
├── script.js       # Logique JavaScript
├── style.css       # Styles CSS
└── README.md       # Cette documentation
```

## Utilisation

1. Ouvrir `index.html` dans un navigateur web
2. Entrer un nom d'utilisateur
3. Taper un mot de passe dans le champ de saisie
4. La boîte de validation s'affiche automatiquement avec les critères à respecter
5. Chaque critère se colore en vert au fur et à mesure de sa validation

## Technologies Utilisées

- **HTML5** : Structure et formulaire
- **CSS3** : Mise en forme et animations
- **JavaScript** : Validation en temps réel avec expressions régulières
- **Google Fonts** : Polices Roboto et Playwrite IN Guides

## Critères de Validation

Le mot de passe doit contenir :
- Au moins une lettre minuscule (a-z)
- Au moins une lettre majuscule (A-Z)
- Au moins un chiffre (0-9)
- Au minimum 8 caractères

## Auteur

Tutoriel JavaScript - Vérificateur de Mot de Passe
