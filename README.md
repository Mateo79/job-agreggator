# Job Aggregator

## Préambule

Le projet Job aggregator est le projet final de notre première année de Bachelor à Epitech Lille. Il a pour objectif de pouvoir mettre en lumière tous ce que nous avons appris tout au long de l'année.

Notre but est de créer un site de recherche d'emplois, spécialisé dans l'informatique. En partenariat avec WeLoveDevs, nous offrons la possibilité aux utilisateurs d'accéder à un grand panel d'offres. Elle sont proposées via un système de filtre et de recommandation par IA.

## Installer notre projet

Pour pouvoir utiliser notre projet, il faut d’abord savoir comment l’initialiser correctement.

Après avoir récupéré tous les fichiers de ce répertoire, ouvrez un terminal et placez-vous à la racine du projet.

Exécutez ensuite les commandes suivantes :

    python3 -m venv Myvenv
    source Myvenv/bin/activate
    pip install -r requirements.txt

Le fichier requirements.txt contient toutes les dépendances nécessaires au projet.

Si cette étape se déroule correctement, alors le projet est initialisé et prêt à être utilisé.

## Arborescence requise

Pour utiliser notre projet, il vous faut une arborescence spéciale afin de le faire fonctionner correctement. C'est celle qui vous est proposé dans ce répertoire.

```
JobAggregator/
├── backend/
│   └── ... (fichiers relatifs au backend)
│
├── Database/
│   └── ... (fichiers relatifs à la base de données)
│
├── frontend/
│   └── ... (fichiers relatifs au frontend)
│
├── IA/
│   └── ... (fichiers relatifs à l'intelligence artificielle)
│
├── docker-compose.yml
├── Dockerfile.data
├── requierements.txt
```

## Utiliser notre projet

Pour pouvoir utiliser notre projet, ce n'est pas très compliqué. Après l'avoir initialiser, rester dans votre terminal, à la racine du projet.

Ensuite, effectuer cette simple commande :

```bash
    docker compose up --build
```

Par la suite, rendez-vous sur cette URL :

```html
    http://localhost:5173
```

Vous arriverez sur notre site, plu sprécisement sur noter landing page vous expliquant les différents éléments dans notre site.

Vous pourrez appercevoir, un apperçu de certaines offres que nous proposons. Mais aussi des éléments pour créer votre compte et de se connecter.
Mais aussi des explications de nos valeurs, de nos collaborateur et des avis d'utilisateurs.

Vous pourrez avoir accès à ??? pages différentes.

- Un Dashboard
- Une page de login/register
- La page principale avec les offres
- Une page pour donner plus d'informations sur une offre choisie
