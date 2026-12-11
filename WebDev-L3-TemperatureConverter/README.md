# Convertisseur de Température

Application web simple et responsive permettant de convertir instantanément des valeurs de température entre **Celsius (°C)**, **Fahrenheit (°F)** et **Kelvin (K)**, avec validation des données saisies et contrôle physique du zéro absolu.

---

## Aperçu de l'interface

![Aperçu du convertisseur de température](./cap_readme3/temperature.png)

L'interface s'articule autour d'une carte centrale épurée (`Conversion de température`) comprenant :
- Un champ numérique pour saisir la température souhaitée (`Entrez la valeur de la température`).
- Deux listes déroulantes permettant de choisir l'unité d'origine (`De:`) et l'unité cible (`Vers:`).
- Un bouton d'action `Convertir`.
- Une zone d'affichage dynamique du résultat (`Résultat: --` par défaut).

---

## Fonctionnalités détaillées

### 1. Saisie et normalisation des valeurs
- Le champ `#valeur` (`type="number"`) accepte les valeurs positives, négatives et décimales.
- Dans `script.js`, la saisie est nettoyée (`trim()`) et les virgules éventuelles sont converties en points (`.replace(",", ".")`) avant d'être transformées en nombre (`Number()`).

### 2. Validation des entrées et gestion des erreurs
Avant d'effectuer le calcul, l'application vérifie plusieurs conditions et affiche un message explicite en rouge (`#erreur`) tout en réinitialisant le résultat à `Résultat: --` en cas d'anomalie :
- **Valeur manquante ou invalide** : vérification que le champ n'est pas vide et que la valeur est un nombre fini (`Number.isFinite(valeur)`).
- **Sélection des unités** : contrôle de la présence d'une unité source (`#entree`) et d'une unité cible (`#sortie`).
- **Respect du zéro absolu** : vérification par rapport aux limites physiques minimales de chaque échelle :
  - Celsius : `-273,15 °C`
  - Fahrenheit : `-459,67 °F`
  - Kelvin : `0 K`
  
  Toute valeur inférieure au zéro absolu bloque la conversion et affiche un message d'erreur dédié.

### 3. Moteur de conversion (pivot en Celsius)
Les conversions sont gérées en deux étapes dans `script.js` afin de couvrir toutes les combinaisons entre `C`, `F` et `K` sans duplication :
1. **Conversion de l'unité source vers Celsius** :
   - `°C → °C` : valeur inchangée
   - `°F → °C` : `(valeur - 32) * 5 / 9`
   - `K → °C` : `valeur - 273.15`
2. **Conversion de Celsius vers l'unité cible** :
   - `°C → °C` : valeur en Celsius
   - `°C → °F` : `(celcius * 9 / 5) + 32`
   - `°C → K` : `celcius + 273.15`

Le résultat final est formaté avec deux décimales (`toFixed(2)`) et suivi du symbole de l'unité choisie (`C`, `F` ou `K`).

### 4. Design et ergonomie responsive
- **Typographie** : utilisation de la police Google Fonts `Poppins`.
- **Mise en page centrée** : centrage vertical et horizontal via Flexbox (`min-height: 100vh`).
- **Composants arrondis** : carte avec ombre portée (`border-radius: 15px`, `box-shadow`) et champs/boutons en forme de pilule (`border-radius: 25px`) avec effet au survol sur le bouton `Convertir`.
- **Adaptation mobile** : règle `@media (max-width: 786px)` ajustant la largeur de la carte à `90%` sur les petits écrans.

---

## Structure du projet

```text
WebDev-L3-TemperatureConverter/
├── cap_readme3/
│   └── temperature.png    # Capture d'écran de l'application
├── index.html             # Structure HTML de l'interface
├── style.css              # Feuille de style et règles responsive
├── script.js              # Logique de validation et de conversion
└── README.md              # Documentation du projet
```

---

## Technologies utilisées

- **HTML5** : structure sémantique du formulaire de conversion.
- **CSS3** : Flexbox, ombres portées, bordures arrondies, Media Queries et police `Poppins`.
- **JavaScript (Vanilla)** : manipulation du DOM, écouteur d'événement sur le bouton, validation des saisies et formules de conversion.

---

## Utilisation en local

1. Cloner ou télécharger le dépôt :
   ```bash
   git clone <url-du-depot>
   ```
2. Ouvrir le dossier du projet et lancer `index.html` directement dans un navigateur web (ou via l'extension **Live Server** de VS Code).
3. Saisir une température, sélectionner les unités `De:` et `Vers:`, puis cliquer sur **Convertir**.
