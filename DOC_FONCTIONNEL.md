# Document Fonctionnel - Application To-Do List ✅

Ce document détaille le fonctionnement interne de l'application To-Do List, en mettant l'accent sur le cycle de vie des tâches et le mécanisme de stockage.

## 1. Cycle de Vie d'une Tâche

Le cycle de vie d'une tâche dans l'application est géré par les Signaux Angular (Signals), assurant une réactivité optimale de l'interface.

1.  **Création (`Addition`)** : 
    - L'utilisateur saisit un titre.
    - Une nouvelle instance de l'objet `Task` est créée avec un `id` unique (basé sur `Date.now()`), le `title` saisi, `completed: false` et une date de création.
    - La tâche est ajoutée en tête de la liste des tâches via la méthode `update()` du signal `tasks`.

2.  **Modification d'État (`Toggle`)** :
    - L'utilisateur clique sur la case à cocher.
    - L'application identifie la tâche par son `id`.
    - L'état `completed` est inversé (`true` <-> `false`).
    - L'interface utilisateur se met à jour instantanément (barrage du texte, changement de couleur).

3.  **Filtrage (`Filtering`)** :
    - L'état du filtre (`all`, `active`, `completed`) est géré par un signal distinct.
    - Un signal "calculé" (`computed`) produit dynamiquement la liste des tâches visibles en fonction du filtre actif, sans modifier la source de données principale.

4.  **Suppression (`Deletion`)** :
    - L'utilisateur clique sur l'icône de suppression.
    - La tâche est retirée définitivement du signal `tasks`.

## 2. Type de Stockage

L'application utilise un stockage de type **Persistance Locale**.

- **Mécanisme** : `Web Storage API` (spécifiquement `localStorage`).
- **Fonctionnement** :
    - **Lecture au démarrage** : Lors de l'initialisation de l'application, le signal `tasks` est pré-rempli avec les données extraites de `localStorage.getItem('tasks')`.
    - **Écriture automatique** : Un `effect` Angular surveille en permanence le signal `tasks`. À chaque modification (ajout, suppression, changement d'état), la liste complète est sérialisée en JSON et sauvegardée via `localStorage.setItem('tasks', ...)`.
- **Avantages** : 
    - Les données survivent au rafraîchissement de la page ou à la fermeture du navigateur.
    - Pas besoin de base de données externe pour une utilisation personnelle simple.
    - Accès instantané et synchrone aux données.
