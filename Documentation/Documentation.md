# Documentation - Job Aggregator

## Introduction

Cette documentation présente les principaux choix techniques réalisés durant le projet Job Aggregator.
L’objectif du projet est de développer une plateforme web de recherche d’emplois et de stages utilisant l’API WeLoveDevs afin d'apporter une aide aux jeunes développeurs et développeuses d'obtenir un emploi. 

Chaque décision va être expliquée selon trois axes :

Why : Pourquoi ce choix a été fait
How : Comment nous l'avons implémenté
Trade-off : Avantages et limites de ce choix.

## Product Choices

### Utilisateurs cibles
Cette première partie sera centré sur les choix des utilisateurs cibles

1. Why

Nous avons choisi de cibler :

- Les étudiants recherchant un stage
- Les jeunes développeurs
- Et plus largement les profils juniors dans la tech

Car ces utilisateurs ont souvent des difficultés à trouver des offres adaptées à leur niveau sur des plateformes plus généralistes.

2. How

Grâce au partage et à la mise en avant d'offres de développement ainsi que des filtres spécifiques aux technologies

3. Trade-off

- Avantage : expérience plus pertinente pour les développeurs
- Limite : audience plus restreinte qu’une plateforme généraliste

### Priorisation des problèmes utilisateurs
Ensuite, concentrons-nous sur notre priorisation des problèmes utilisateurs

1. Why

Sur des plateformes plus généralistes, il y a généralement des difficulté à trouver des offres pertinentes. Et surtout on peut y trouver une surcharge d’informations

2. How

Nous avons ajouté :

- Une recherche rapide et ciblée
- Des filtres avancés
- Une organisation claire des annonces

3. Trade-off
- Avantage : Meilleure expérience utilisateur
- Limite : Complexité supplémentaire côté frontend

## Choix du Dashboard

## Choix d'architecture

Cette partie va nous permettre de justifier nos choix pour créer notre solution répondant au mieux au problème initiale.

### Frontend

1. Why

Pour le frontend, il nous fallait une identité visuelle forte, des éléments et des intéractions permettant une utilisation efficace et adaptée au besoins répondu par notre projet.
Nous avons donc choisi le React avec le frameworks Next.js. En effet ces éléments permettent une grande liberté dans l'identité visuelle de qualité, couplé au framework Tailwind pour nous aider à apporter un style unique à notre projet.

2. How

En séparant le Frontend et le Backend, nous avons pu avoir une liberté plus importante et surtout une vitesse d'éxécution plus élevée. 
Nous avons créée différents conposants pour séparé et nous retrouver plus simplement dans notre code. 

3. Trade-off 

- Avantage : Plus de liberté dans la création visuelle
- Limites : Nécéssité d'utiliser une API REST pour relier au Backend.

### Backend

1. Why

Ensuite pour le backend, nous avons choisi d'utiliser Node.js. En effet, cette technologie permet à la fois d'avoir un backend efficace et en même temps de pouvoir relier le front et le back beaucoup plus facilement.

2. How

Routes créées et configurées dans un fichier nommé index.js. Elles seront par la suite reliées par l'API au frontend pour lui permettre d'être fonctionnel.

3. Trade-off

- Avantage : Pouvoir créer et tester le fonctionnement sans nécéssité de frontend
- Limites : Devoir modifiés le front ainsi qu'elles même lors de liaison des deux éléments. 

### Base de données

1. Why

Pour permettre aux utilisateur d'avoir des informations renouvelés, de pouvoir enregistrer leur infos ou encore de créer des compte. 

2. How

Via une base de données MySQL. 

3. Trade-off

- Avantage : Plus pratique lors de l'utilisation de grandes bases de données

### Cybersécurité



### Intelligence Artificielle


## Data choices

### Strategie d'integration de l'API WeLoveDevs

Pour pouvoir avoir des informations à présenter aux utilisateurs, nous avons connecté l'API du site WeLoveDevs. Elle nous a permis d'avoir des informations réelles.

1. Why

Pour faire un bon départ, avoir une base solide est une bonne solution.

2. How

Via un script python, on vient récupérer toutes les informations de L'API

3. Trade-off

- Avantage : 

### Choix sur l'intelligence artificielle


### Choix pour la sécurité du projet


### CI choices

### Alternatives rejetées

Durant le projet, nous avons réfléchi à différentes manières de développer notre résultat. Certaines étaient utiles et précieuse pour notre avancée, et d'autres ne correspondait pas à ce que nous recherchions pour différentes raisons. 

- Prisma : Au départ, notre base de données devait être faite via l'outil Prisma. Cependant, connecter au reste du projet était fastidieux et nous avons préféré du Mysql, bien plus simple à utiliser et à introduire dans notre solution. 

- MongoDB : Fonctionnant avec Python, et au vu du fait que les requêtes vers l'API WeLoveDevs étaient faite en Python, nous avions d'abord, à la suite de l'échec de Prisma, réfléchi à cette alternative. Cependant, cela nous aurait contraint de faire l'entièrté du Backend en Python. Ce qui ne nous à pas du tout plu et convaincu.

- 