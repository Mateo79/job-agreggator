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

Nous avons choisi de cibler les étudiants recherchant un stage, les jeunes développeurs et plus largement les profils juniors dans la tech.
En effet, ces personnes ont souvent des difficultés à trouver des offres adaptées à leur niveau sur des plateformes plus généralistes.
Nous faisons cela grâce au partage et à la mise en avant d'offres de développement ainsi que des filtres spécifiques aux technologies

Cette méthodes et cette façon de faire à comme avantage de donner une expérience plus pertinente pour les développeurs
Mais elle à aussi une limite. C'est que notre audience est beaucoup plus restreinte qu’une plateforme généraliste

### Priorisation des problèmes utilisateurs

Ensuite, concentrons-nous sur notre priorisation des problèmes utilisateurs

Sur des plateformes plus généralistes, il y a généralement des difficulté à trouver des offres pertinentes. Et surtout on peut y trouver une surcharge d’informations. C'est pourquoi nous avons décidé de garder un point d'honneur dans l'amélioration et la résolution de ces problèmes dans Git Your Job 

Pour cela, nous avons ajouté une recherche rapide et ciblée, des filtres avancés et une organisation claire des annonces

Grâce à ceci, nous avons une meilleure expérience utilisateur avec pour seul difficultés, une complexité supplémentaire côté frontend

### Dashboard Utilisateur

Notre but avec ce dashboard était simple, nous voulions permette à l'utilisateur de ne pas à avoir à se déplacer dans différentes sections pour trouver les informations qui lui est relatif. On peut penser aux différentes candidatures demandés ou encore les offres qui correspondent à chacun.
Nous avons donc découpé le dashboard en plusieurs sections :

- Les cartes des statistiques en haut pour voir les éléments importants d'un coup d'oeil, candidatures envoyées, offres mises de côté, entretiens, score du profil.
- En dessous, un tableau qui liste les dernières candidatures avec leur statut
- Un bloc dédié aux recommandations générées par le moteur IA
- Et enfin, des boutons d'accès rapide pour les actions les plus courantes, modifier son CV, ses préférences, parcourir les offres

Les éléments déterminé par l'IA sont présents dès l'ouverture du dashboard permettant à l'utilisateur d'avoir directement les informations importantes.

## Choix d'architecture

Cette partie va nous permettre de justifier nos choix pour créer notre solution répondant au mieux au problème initiale.

Avoir un poste de travail propre est idéal pour créer un projet le plus efficacement possible. C'est pourquoi nous avons séparer chaque features en différents dossiers et fichiers pour pouvoir travailler facilement avec les différents éléménts. 

### Frontend

Pour le frontend, il nous fallait une identité visuelle forte, des éléments et des intéractions permettant une utilisation efficace et adaptée au besoins répondu par notre projet.
Nous avons donc choisi le React avec le frameworks Next.js. En effet ces éléments permettent une grande liberté dans l'identité visuelle de qualité, couplé au framework Tailwind pour nous aider à apporter un style unique à notre projet.

En séparant le Frontend et le Backend, nous avons pu avoir une liberté plus importante et surtout une vitesse d'éxécution plus élevée. 
Nous avons créée différents conposants pour séparé et nous retrouver plus simplement dans notre code. 
Cela nécéssite d'utiliser une API REST pour relier au Backend.

### Backend

Ensuite pour le backend, nous avons choisi d'utiliser Node.js. En effet, cette technologie permet à la fois d'avoir un backend efficace et en même temps de pouvoir relier le front et le back beaucoup plus facilement.

Nous l'avons fait via la création et la configuration de différents routes dans un fichier nommé index.js. Elles seront par la suite reliées par l'API au frontend pour lui permettre d'être fonctionnel.

Elles permettent de pouvoir créer et tester le fonctionnement sans nécéssité de frontend. Mais nécessite de devoir modifiés le front ainsi qu'elles même lors de liaison des deux éléments. 

### Base de données

Pour permettre aux utilisateur d'avoir des informations renouvelés, de pouvoir enregistrer leur infos ou encore de créer des compte. 
Pour cela, nous avons choisi tout simpelemnt une base de données MySQL car elle permet une meilleur pratique lors de l'utilisation de grandes bases de données. Mais nécessite un conteneur docker juste pour lui et nécessite une liaison en plus avec tout le reste.

### Cybersécurité

La cybersécurité est un élément essentiellement au déploiement de notre projet. En effet, pour garantir la sécurité des données à la fois des utilisateurs et des données des offres proposées par les différentes entreprises. Nous avons donc implementé plusieurs élément de cyber afin d'assurer aux utilisateurs, une expérience sécurisé et fiable. 
Nous avons fait : 

- Des Tokens. Il permettent lors de la création d'un compte ou à la connexion de "valider" cette dit-connexion. Celui-ci est supprimé après un certain temps ou à la déconnexion. 
- Ensuite, un middleware pour pouvoir vérifier les tokens de connexions des utilisateurs. Cela permet de vérifier la validité de l'utilisateur, vérifier qu'il est bien connecté avec son compte. 
- Puis, CORS. Cela permet de vérifier la source de la requête pour s'assurer qu'elle vient bien du site via un token valide, et pas d'un logiciel tiers qui n'a pas les droits. 
- Nous avons aussi ajouté, Helmet. C'est un élément qui sécurise les en-tête HTTP, cela permet d'éviter les failles XSS dans notre app. 
- Mais il y a aussi l'utilisation de bcrypt, Cela permet de crypter le mot de passe des utilisateurs pour éviter de les avoirs en clairs dans la base de données. 
- Et enfin, nous avons ajouter une limite de trois rafraichissement de l'API ainsi qu'un anti-bruteforce. Ces deux élément permettent d'éviter les spams d'actions sur notre site. Pour éviter les ralentissement du site.

Tout ceci permet de rendre notre site plus fiable d'utilisation, et plus efficace contre les cyberattaques. 

### Intelligence Artificielle

Nous avons choisi d’intégrer une intelligence artificielle afin de proposer des recommandations d’offres d’emploi personnalisées aux utilisateurs.
L’objectif principal est d’aider les utilisateurs (notamment les profils juniors) à trouver plus rapidement des offres pertinentes en fonction de leur profil, sans devoir parcourir un grand nombre d’annonces.
Cette approche permet d’améliorer l’expérience utilisateur, de proposer des suggestions intelligentes et adaptées et de valoriser les compétences et le parcours de chaque utilisateur.

Nous avons mis en place un système de recommandation basé sur le traitement du langage naturel (NLP) et la similarité entre profils utilisateurs et offres d’emploi.

Ça permet une recommandations personnalisées et pertinentes ainsi qu'une implémentation relativement simple et rapide. Mais le modèle est basé uniquement sur du texte (pas de deep learning) donc Dépend fortement de la qualité des données. Et surtout, il n'y a pas de prise en compte du comportement utilisateur (clics, historique)
    

## Data choices

L'élément centrale de ce projet ce trouve dans cette partie. Elle y décrit le script Python utilisé pour récupérer les offres depuis l’API WeLoveDevs, les transformer, puis les stocker en base de données MySQL.
Notre objectif est de construire un pipeline automatisé capable de récupérer des offres d’emploi paginées, normaliser les données et éviter les doublons côté entreprise

Nous avons mis en place ce script pour résoudre plusieurs problèmes :
- Les données d’offres d’emploi changent fréquemment
Nous avons donc besoin d’une base locale rapide et structurée. L’API externe n’est pas directement optimisée pour toutes les requêtes frontend
Nous voulons éviter les appels API en temps réel côté utilisateur. Ce script agit donc comme un ETL (Extract - Transform - Load) simplifié.

Le script utilise dotenv pour sécuriser les informations sensibles comme la clé API ou encore les identifiants MySQL. Cela permet de ne jamais hardcoder les secrets dans le code, puis de pouvoir récupération de manière sécurisée les données dans un JSON.

Cela permet pas mal d'avantage. D'abord, une architecture simple et lisible, mais surtout une gestion asynchrone mais surtout une automatisation complète. Elle a tout de mène ses défault : Une forte dépendance envers l’API WeLoveDevs et pas de cache intelligent.


### Strategie d'integration de l'API WeLoveDevs

Pour pouvoir avoir des informations à présenter aux utilisateurs, nous avons connecté l'API du site WeLoveDevs. Elle nous a permis d'avoir des informations réelles. Cela nous permet de faire un bon départ, car nous aurons une base solide ce qui est une bonne solution.

Nous le faisons via un script python, on vient récupérer toutes les informations de L'API

Elle permet comme nous l'avons dit d'avoir des informations dès le départ de notre site ce qui permet d'obtenir une réputation à l'aube de notre projet.

### CI choices



### Alternatives rejetées

Durant le projet, nous avons réfléchi à différentes manières de développer notre résultat. Certaines étaient utiles et précieuse pour notre avancée, et d'autres ne correspondait pas à ce que nous recherchions pour différentes raisons. 

- Prisma : Au départ, notre base de données devait être faite via l'outil Prisma. Cependant, connecter au reste du projet était fastidieux et nous avons préféré du Mysql, bien plus simple à utiliser et à introduire dans notre solution. 

- MongoDB : Fonctionnant avec Python, et au vu du fait que les requêtes vers l'API WeLoveDevs étaient faite en Python, nous avions d'abord, à la suite de l'échec de Prisma, réfléchi à cette alternative. Cependant, cela nous aurait contraint de faire l'entièrté du Backend en Python. Ce qui ne nous à pas du tout plu et convaincu.

- 


## WCAG 2.1 Level AA

Pour le visuel, nous avions obligation de respecter le WCAG 2.1 Level AA obligeant d'avoir beaucoup plus d'accessibilité pour permettre à un plus large panel de personne, d'accéder facilement à notre site.

### Contraste des couleurs

Tout d'abord, un meilleur contraste des couleurs. Il faut un score minimal de 4:50:1 pour les textes normales. Et 3:1 Pour les gros textes. 
Nous nous sommes assurés que ce soit le cas.

### Navigation clavier obligatoire

Ensuite, nous nous sommes assurés que nous pouvions accéder à l'ensemble du site avec seulement son clavier. Certaines personnes n'ayant pas de souris, le site leur est tout de même accessible.

### Messages d’erreur accessibles

Et enfin les messages d'erreur sont accessibles simplement. Elle permette aux utilisateurs de ne pas être perdu lors de la navigation sur le site.