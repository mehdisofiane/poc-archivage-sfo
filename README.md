# POC — Archivage automatique Outlook ⇄ Salesforce

Site de présentation (one-page) d'un **Proof of Concept** : déplacer automatiquement
vers le dossier **« Traités SFO »** les mails présents à la fois sur Outlook et
Salesforce, afin de ne conserver dans les boîtes de service que les véritables
rejets à traiter.

**Auteur :** Mahdi Sofiane HADDADOU
**Direction :** Solution Numérique & Paiements
**Département :** Performance Opérationnelle

---

## Contenu

Le site présente :

1. **Contexte** — la migration des boîtes de service d'Outlook vers Salesforce.
2. **Le problème** — les trois types de mails (Rejets SFO, doublons, à archiver).
3. **L'existant** — dataflows Gen1 (Fabric) + datalake Databricks + modèle sémantique.
4. **Architecture cible** — schéma interactif animé (cliquer sur un composant).
5. **Vue fonctionnelle** — cycle de vie d'un mail, étape par étape.
6. **Vue technique** — flux Power Automate, requête DAX, déplacement, sécurité.
7. **Le POC** — périmètre, critères de succès, déroulé, risques.
8. **Industrialisation** — du POC à la généralisation.

## Structure du repo

```
.
├── index.html              # page principale
├── assets/
│   ├── styles.css          # charte graphique (style AXA)
│   ├── script.js           # diagramme interactif + onglets
│   └── logos/              # logos SVG autonomes (aucune dépendance externe)
│       ├── axa.svg
│       ├── outlook.svg
│       ├── salesforce.svg
│       ├── databricks.svg
│       ├── powerbi.svg
│       ├── fabric.svg
│       ├── powerautomate.svg
│       └── exchange.svg
├── .nojekyll               # désactive le traitement Jekyll sur GitHub Pages
└── README.md
```

> 100 % autonome : aucun CDN ni ressource externe. Le site fonctionne hors-ligne
> et tel quel sur GitHub Pages.

## Démarrage rapide (repo Git prêt à l'emploi)

Un **bundle Git** avec l'historique complet est fourni : `poc-archivage-sfo.bundle`.
C'est le moyen le plus simple d'obtenir un vrai repo clonable.

```bash
git clone poc-archivage-sfo.bundle poc-archivage-sfo
cd poc-archivage-sfo
# le repo est sur la branche main, avec un commit initial déjà fait
```

> ℹ️ Le dossier de travail peut contenir un sous-dossier `.git` incomplet (limite
> technique de l'environnement de génération). **Supprimez-le** avant d'initialiser
> votre propre repo, ou utilisez simplement le bundle ci-dessus.
> Sous Windows (PowerShell) : `Remove-Item -Recurse -Force .git`

## Aperçu en local

Ouvrir simplement `index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8080
# puis http://localhost:8080
```

## Publication sur GitHub Pages

1. Créer un repo sur GitHub (ex. `poc-archivage-sfo`).
2. Pousser le contenu de ce dossier :

   ```bash
   git remote add origin https://github.com/<votre-compte>/poc-archivage-sfo.git
   git add .
   git commit -m "POC archivage automatique Outlook / Salesforce"
   git branch -M main
   git push -u origin main
   ```

3. Sur GitHub : **Settings → Pages → Build and deployment**
   - *Source* : `Deploy from a branch`
   - *Branch* : `main` / `/ (root)` → **Save**
4. Le site est publié sous quelques minutes à l'adresse :
   `https://<votre-compte>.github.io/poc-archivage-sfo/`

## Note

Les logos (AXA, Microsoft, Salesforce, Databricks) sont des reproductions SVG
simplifiées, intégrées uniquement à titre illustratif pour le schéma
d'architecture de ce document de travail interne.
