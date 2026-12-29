# Réponses aux 7 questions

## 1. sonar-project.properties
Fichier à la racine du projet. Il configure l'analyse SonarQube : clé du projet, dossiers analysés, tests et exclusions.

## 2. .gitlab-ci.yml
Fichier à la racine, avec les stages : install, test, sonarqube, build, deploy. Le déploiement est ici simulé par des messages.

## 3. Dockerfile
Il décrit comment construire l'image : build de l'application avec Node, puis publication avec Nginx.

## 4. Peut-on remplacer .gitlab-ci.yml par Jenkins ?
Jenkins est un serveur d'automatisation open source. Il sert à faire l'intégration et le déploiement continus (CI/CD) : à chaque changement du code, il installe, teste, analyse, construit et déploie l'application.

Oui, on peut le remplacer : on écrit un fichier `Jenkinsfile` avec les mêmes stages, on crée un job Pipeline dans Jenkins relié au dépôt Git, puis on ajoute un webhook pour le lancer après un push ou une merge request.

## 5. Rôle de Kubernetes et relation avec le Dockerfile
Kubernetes est un orchestrateur de conteneurs : il les déploie, les redémarre en cas de panne, ajuste leur nombre selon la charge et répartit le trafic.

Kubernetes ne lit pas le Dockerfile. La relation passe par l'image :
Dockerfile → `docker build` → image → registre (Docker Hub) → Kubernetes télécharge l'image et lance les conteneurs.

## 6. Équivalent du GitLab Runner dans Jenkins
C'est l'agent Jenkins (anciennement « slave »). Le contrôleur Jenkins organise le pipeline et l'agent exécute les stages. `agent any` signifie : n'importe quel agent disponible.

## 7. Notions et commandes Docker
- Image : modèle en lecture seule qui contient l'application et ses dépendances.
- Conteneur : instance d'une image en cours d'exécution (ou arrêtée).
- Docker Hub : registre en ligne pour partager et télécharger des images.

| Commande | Rôle |
|---|---|
| `docker build -t react-app .` | construire une image |
| `docker images` | lister les images |
| `docker run -d -p 8080:80 --name react-container react-app` | créer et lancer un conteneur |
| `docker ps -a` | lister tous les conteneurs |
| `docker logs react-container` | voir les logs |
| `docker exec -it react-container sh` | entrer dans le conteneur |
| `docker stop react-container` | arrêter |
| `docker start react-container` | redémarrer |
| `docker rm react-container` | supprimer le conteneur |
| `docker rmi react-app` | supprimer l'image |
| `docker login` | se connecter à Docker Hub |
| `docker pull nginx` | télécharger une image |
| `docker tag react-app monuser/react-app` | renommer pour Docker Hub |
| `docker push monuser/react-app` | envoyer l'image |
