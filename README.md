
# 🚀 TaskGenius AI - Gestionnaire de Tâches Intelligent

TaskGenius AI est une application moderne de gestion de tâches qui allie la simplicité d'une To-Do list classique à la puissance de l'Intelligence Artificielle (Google Gemini).

## ✨ Fonctionnalités Principales

- **Gestion CRUD complète** : Ajouter, afficher, modifier et supprimer des tâches.
- **Organisation intelligente** : Catégorisation automatique et gestion des priorités.
- **Assistance IA** : Décomposition automatique des tâches complexes en sous-tâches actionnables via Gemini AI.
- **Système de Rappels** : Planification de notifications pour ne jamais manquer une échéance.
- **Recherche & Filtrage** : Retrouvez vos tâches instantanément grâce à une barre de recherche performante.
- **Design Responsive** : Interface élégante et ergonomique optimisée pour Web et Mobile.
- **Persistance des données** : Vos tâches sont sauvegardées localement dans votre navigateur.

## 🛠️ Installation

1. **Cloner le dépôt** :
   ```bash
   git clone https://github.com/dynahomarir-debug/taskGenius.git
   cd taskgenius-ai
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Configuration de l'API** :
   Le projet nécessite une clé API Google Gemini. Assurez-vous d'avoir configuré votre variable d'environnement `API_KEY`.

## 🚀 Lancement

Pour lancer l'application en mode développement :
```bash
npm run dev
```
L'application sera accessible sur `http://localhost:3000`.

## 📖 Guide d'Utilisation

1. **Ajouter une tâche** : Cliquez sur le bouton "Ajouter une tâche". Saisissez le titre. L'IA suggérera automatiquement une catégorie et une priorité.
2. **Utiliser l'IA** : Sur chaque tâche, cliquez sur l'icône ✨ (Magic wand) pour que l'IA décompose votre tâche en étapes concrètes.
3. **Modifier une tâche** : Survoler une tâche et cliquer sur l'icône de crayon pour éditer les détails en ligne.
4. **Définir un rappel** : Lors de la création ou modification, choisissez une date et heure de rappel. Une notification s'affichera au moment voulu.
5. **Marquer comme terminé** : Cochez la case à gauche du titre de la tâche.

## 🧪 Spécifications Techniques (Génie Logiciel)

### Besoins Fonctionnels
- Création/Modification/Suppression (CRUD).
- Marquage de complétion.
- Calcul des statistiques de productivité.
- Système de notifications temps réel.

### Besoins Non-Fonctionnels
- **Ergonomie** : Interface épurée avec Tailwind CSS.
- **Performance** : Filtrage via `useMemo` pour une fluidité maximale.
- **Disponibilité** : Fonctionne hors-ligne grâce au `localStorage`.
- **Accessibilité** : Respect des standards ARIA.

---
Réalisé dans le cadre du projet académique de Génie Logiciel.
