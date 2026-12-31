# SOCIAL QUIZ — Organisateur Windows

Cette version de l'application Windows embarque le jeu et son serveur local. Elle ne demande pas d'installer Node.js ou un autre outil sur le PC de l'organisateur.

## Créer l'installateur EXE

1. Ouvre l'onglet **Actions** du dépôt.
2. Sélectionne **Build Windows EXE**.
3. Clique sur **Run workflow** si aucune compilation n'est déjà en cours.
4. Attends que l'exécution affiche une coche verte.
5. Ouvre l'exécution et télécharge l'artefact **SOCIAL-QUIZ-Organisateur-Windows**.
6. Décompresse le ZIP et lance l'installateur Windows.

La compilation est effectuée par GitHub Actions. L'installateur n'est pas ajouté directement au dépôt.

## Jouer avec les téléphones

1. Lance **SOCIAL QUIZ Organisateur** sur le PC.
2. Connecte le PC et les téléphones au même réseau Wi-Fi.
3. L'application affiche une ou plusieurs adresses locales du type http://192.168.x.x:3000.
4. Ouvre cette adresse sur chaque téléphone avec un navigateur.
5. Sur le PC, sélectionne **Multijoueur**, crée un salon et communique le code aux joueurs.
6. Les joueurs choisissent **Multijoueur**, saisissent leur pseudo et le code.
7. L'organisateur lance la partie depuis le PC.

Le salon accepte jusqu'à 20 joueurs. Le quiz comporte actuellement 10 questions tirées d'une banque de 12 questions. Chaque question a un compte à rebours de 15 secondes.

## Limites actuelles

- Cette version embarque un serveur local : les téléphones doivent être sur le même Wi-Fi que le PC.
- Elle ne fournit pas encore de serveur public pour jouer depuis des réseaux différents.
- La banque de 20 000 questions demandée n'est pas encore intégrée.
