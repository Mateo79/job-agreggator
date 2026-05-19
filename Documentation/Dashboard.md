### Dashboard Utilisateur

# Pourquoi ?

Quand on a commencé à réfléchir au dashboard, la question de départ était assez basique : 
Comment faire pour que l'utilisateur comprenne en arrivant ce qu'il peut faire, sans avoir à cliquer partout ? 
Sur une plateforme de recherche d'emploi, les gens n'ont pas forcément envie de passer cinq minutes à chercher où en sont leurs candidatures.

Du coup on s'est fixé trois questions auxquelles le dashboard doit répondre directement : 
    - Où en sont mes candidatures ?
    - Quelles offres me correspondent ?
    - Qu'est-ce que je peux faire maintenant ?

Si ces trois réponses sont visibles rapidement, on pense que l'utilisateur va rester, comprendre l'intérêt de la plateforme, et revenir. 
C'est aussi là qu'on affiche les sorties de nos modules Data et IA, ce qui était demandé dans le sujet.

# Comment ?

On a découpé le dashboard en plusieurs sections React, chacun s'occupe d'une chose précise et ne touche pas aux autres :

- Les cartes de stats en haut pour voir les chiffres importants d'un coup d'oeil, candidatures envoyées, offres mises de côté, entretiens, score du profil
- Un tableau en dessous qui liste les dernières candidatures avec leur statut
- Un bloc dédié aux recommandations générées par le moteur IA
- Quelques boutons d'accès rapide pour les actions les plus courantes, modifier son CV, ses préférences, parcourir les offres

Dans un premier temps, les données étaient écrites directement dans le JSX, sans `.map()` ni appel API. C'était un choix volontaire pour avancer sur la partie visuelle sans attendre que le backend soit opérationnel. La mise en page utilise Tailwind avec une grille qui se réorganise automatiquement selon la taille de l'écran. Les routes sont techniquement protégées mais on a désactivé la vérification le temps de faire les tests d'interface.

## Avantages et inconvénients

# Ce que ça nous a apporté :

- On a pu avancer sur le frontend sans bloquer sur le backend
- Chaque sections est indépendant, on peut modifier l'un sans risquer de casser les autres
- Les widgets Data et IA sont bien présents dès l'ouverture du dashboard, conformément au sujet

# Les limites qu'on a identifiées :

- Les données affichées sont statiques pour l'instant, ça ne reflète pas encore une vraie utilisation
- Il faudra retravailler pas mal de choses pour connecter les vrais appels API et gérer les états de chargement
- Ne pas avoir utilisé `.map()` va rendre la connexion au backend un peu plus laborieuse
