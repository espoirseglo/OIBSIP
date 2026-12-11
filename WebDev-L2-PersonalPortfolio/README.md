# Portfolio d'Espoir Seglo

Portfolio personnel de développeur web. Ce site présente le profil, le parcours, les compétences et quelques projets d'Espoir Seglo, et permet aux visiteurs de le contacter.

## Aperçu

Le site est organisé en cinq sections accessibles depuis le menu principal : **Profil**, **À propos**, **Compétences**, **Projets** et **Contact**. La barre de navigation reste visible en haut de la page. Des flèches en bas de certaines sections permettent également de passer à la suivante.

## Fonctionnalités

### Profil

- Présente le nom, le métier et la photo de profil.
- Le bouton **Download CV** ouvre le CV PDF présent dans `assets/`.
- Le bouton **Contact Info** amène à la section Contact.
- Les icônes donnent accès aux profils LinkedIn et GitHub.

![Section Profil](assets/cap_readme2/profil.png)

### À propos

Présente une photo, des informations sur l'expérience et la formation, ainsi qu'un court texte de présentation. Une flèche mène à la section Compétences.

![Section À propos](assets/cap_readme2/about.png)

### Compétences

Les compétences sont présentées par catégories, avec un niveau indicatif pour chaque technologie ou outil :

- **Frontend** : HTML, CSS, JavaScript, React et Tailwind CSS.
- **Backend** : PHP et Node.js.
- **Bases de données** : MySQL et PostgreSQL.
- **Outils** : VS Code, Git, XAMPP et GitHub.

![Section Compétences](assets/cap_readme2/skills.png)

### Projets

Chaque projet est présenté avec une image, une description et des boutons menant à une ressource externe ou à une démonstration vidéo locale :

| Projet | Description | Ressources affichées |
| --- | --- | --- |
| **Hackathon 2026** | Site de présentation du hackathon et réservation de pass selon le niveau. | Site du projet et vidéo `assets/vid2.mp4`. |
| **Luxe Cars** | Site de vente de voitures de luxe et de présentation de catalogues de véhicules. | Lien externe et vidéo `assets/vid1.mp4`. |
| **Anonshield 2026** | Plateforme de signalement anonyme, sans inscription. | Dépôt GitHub et vidéo `assets/vid3.mp4`. |

Les destinations des boutons sont définies dans `index.html`. À noter : le bouton externe de **Luxe Cars** pointe actuellement vers la même adresse que celui du Hackathon ; vérifiez ou remplacez cette adresse avant publication.

![Section Projets](assets/cap_readme2/project.png)

### Contact

La section affiche l'adresse e-mail, le numéro de téléphone et la localisation. Les liens e-mail et téléphone ouvrent respectivement le logiciel de messagerie et l'application d'appel configurés sur l'appareil.

Le formulaire demande le nom, l'e-mail, le sujet et le message. Les champs sont obligatoires et le navigateur vérifie le format de l'adresse e-mail. Lors de l'envoi, le formulaire prépare un message via `mailto:` : il dépend donc d'un logiciel de messagerie configuré et **n'utilise pas de serveur ni de service d'envoi**.

![Section Contact](assets/cap_readme2/contact.png)

### Navigation, affichage et accessibilité

- Sur petit écran, un bouton ouvre et ferme le menu de navigation. Choisir une rubrique le referme ; la touche **Échap** ferme également le menu.
- Le bouton de thème alterne entre le mode clair et le mode sombre. Le choix est enregistré dans le stockage local du navigateur (`localStorage`) pour les visites suivantes sur le même navigateur.
- Les commandes de menu et de thème exposent leur état aux technologies d'assistance.
- La mise en page s'adapte aux différentes largeurs d'écran.

## Démarrer le site

Le projet est un site statique : aucune installation de dépendances ni compilation n'est nécessaire.

1. Téléchargez ou clonez le projet.
2. Ouvrez `index.html` dans un navigateur.

Pour un aperçu fidèle, gardez les dossiers et fichiers du projet à leur emplacement relatif : les images, vidéos, le CV et la feuille de style sont chargés depuis `assets/` et `style.css`.

## Technologies

- **HTML** pour le contenu et la structure des sections.
- **CSS** pour les styles, les thèmes et l'adaptation aux écrans.
- **JavaScript natif** pour le menu mobile, le changement de thème et sa mémorisation.

Aucun framework ou outil de compilation n'est requis. La police Poppins est chargée depuis Google Fonts ; une police de remplacement est utilisée si elle n'est pas disponible.

## Structure du projet

```text
.
├── index.html
├── style.css
├── README.md
└── assets/
    ├── cap_readme2/     # Captures d'écran des sections
    ├── vid1.mp4         # Démonstration de Luxe Cars
    ├── vid2.mp4         # Démonstration du Hackathon 2026
    ├── vid3.mp4         # Démonstration d'Anonshield 2026
    └── ...              # Images, icônes et CV PDF
```

## Personnalisation

- Modifiez les textes et les destinations des liens dans `index.html`.
- Ajustez la présentation, les couleurs et les points de rupture responsive dans `style.css`.
- Remplacez les images, vidéos ou le CV dans `assets/` en conservant les noms de fichiers utilisés dans la page, ou mettez à jour leurs références dans `index.html`.