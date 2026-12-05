# Plan d'Action - Le Grand Livre de Noël

## Problèmes Critiques à Corriger

### 1. 📊 Contenu des Modules (DISCREPANCE AVEC BRIEF)
**Fichier**: `src/components/sections/Modules.astro`
- Module 1: 15 pages ✅ (Brief: 3-17 = 15 pages)
- Module 2: 12 pages ❌ (Brief: 18-42 = 25 pages)
- Module 3: 14 pages ❌ (Brief: 43-49 = 7 pages)
- Module 4: 14 pages ❌ (Brief: 50-55 = 6 pages)
- Noms incorrects: "Mission Écriture/Dessin/Logique/Coloriage" vs noms du brief
- **Action**: Corriger les chiffres, noms et descriptions selon le brief

### 2. ⚙️ Configuration Centralisée (DUPLICATION ET HARDCODED)
**Fichiers**: `Base.astro`, `AnnouncementBar.astro`, `CountdownTimer.astro`, `index.astro`, `Hero.astro`
- URLs Chariow, WhatsApp, prix, dates codées en dur dans 6+ endroits
- Variables d'env `.env.example` non utilisées
- **Action**: Créer `src/config/site.ts` centralisé, utiliser `import.meta.env.PUBLIC_*`

### 3. 🎬 Vidéos Non Fonctionnelles
**Fichiers**: `VideoSection.astro`, `index.astro`
- `data-video-id` manquant sur le conteneur
- Thumbnails `video1.jpg`, `video3.jpg` absentes de `public/assets/video-thumbnails/`
- IDs YouTube `VIDEO_ID_1`, `VIDEO_ID_3` placeholders
- **Action**: Ajouter `data-video-id`, créer placeholders thumbnails, documenter IDs réels

### 4. ❓ FAQ Inopérante
**Fichier**: `index.astro` (lignes 175-212)
- Utilise `<button>` + `hidden` au lieu de `<details>` natifs
- Aucun JS pour toggle
- **Action**: Refaire en `<details>`/`<summary>` sémantiques

### 5. 🌟 Preuve Sociale Trompeuse
**Fichier**: `index.astro` (lignes 143-162)
- Section visible alors que brief dit "masquée tant que sans vrais témoignages"
- **Action**: Masquer par défaut, commentaire pour activation future

### 6. 🔗 Liens Footer Cassés
**Fichier**: `Base.astro` (lignes 109-123)
- `#contact`, `#mentions`, `#cgv`, `#confidentialite`, `#remboursement` n'existent pas
- **Action**: Soit créer les sections, soit changer en liens externes/ancres valides

### 7. 📦 Doublons Assets & Scripts
- `src/assets/backgrounds/` ET `public/assets/backgrounds/` (identiques, 5 fichiers chacun)
- `src/scripts/snowfall.js`, `src/assets/scripts/snowfall.js`, `public/scripts/snowfall.js` (triplon)
- **Action**: Garder `public/assets/backgrounds/` pour build, `src/assets/scripts/` pour source, supprimer doublons

### 8. 🎨 Icônes : Émojis → Vraies Icônes SVG
**Partout**: `index.astro`, `Hero.astro`, `Modules.astro`, `Reprinting.astro`, `AnnouncementBar.astro`, `CountdownTimer.astro`, `Base.astro`
- Remplacer tous les 🎁 🎄 ✨ 📝 🎨 🧩 🖍️ ⏰ 💬 ❌ ✅ 🖨️ 📱 💡 📄 par icônes SVG (Lucide, Heroicons, ou custom)
- **Action**: Créer `src/components/ui/Icon.astro` + bibliothèque d'icônes

### 9. 🌌 Onglet/Navigateur Immersif (NOUVEAU)
- Favicon animé, title dynamique, theme-color, PWA manifest
- Animation de neige dans le favicon, notification de titre
- **Action**: Créer `public/manifest.json`, favicon SVG animé, meta tags avancés

### 10. ✨ Immersion Totale Noël 2026/2027 (NOUVEAU)
- Parallaxe multi-couches hero
- Guirlandes animées CSS
- Compteur étoile progression scroll
- Mockup 3D interactif + flipbook
- Particules magiques, effets de lumière
- Music box ambiance (optionnel, respect reduced-motion)
- **Action**: Niveau 1-2 du brief + extras modernes

---

## Ordre d'Exécution Recommandé

| Phase | Tâches | Fichiers |
|-------|--------|----------|
| **0** | Nettoyage git, config centralisée | `.gitignore`, `src/config/site.ts`, `.env` |
| **1** | Correction Modules (chiffres/noms) | `Modules.astro` |
| **2** | FAQ native + Preuve sociale masquée | `index.astro` |
| **3** | Vidéos : data-video-id + thumbnails | `VideoSection.astro`, `public/assets/video-thumbnails/` |
| **4** | Footer liens + duplicated main | `Base.astro`, `index.astro` |
| **5** | Icônes SVG système | `src/components/ui/Icon.astro`, `src/icons/*.svg` |
| **6** | Config env centralisée partout | Tous composants utilisant URLs/prix |
| **7** | Onglet immersif (favicon, manifest, title) | `public/`, `Base.astro` |
| **8** | Immersion avancée (parallaxe, guirlandes, scroll-star, flipbook) | `ChristmasBackground.astro`, `Hero.astro`, nouveaux composants |
| **9** | Nettoyage assets/scripts doublons | `public/`, `src/` |
| **10** | Build propre + test mobile + commit | - |

---

## Décisions Bloquantes (À Confirmer)

1. **URL Chariow réelle** : `https://vvdwdhnv.mychariow.shop/prd_svk1ql7i/checkout` ✓ (dans code)
2. **Prix** : 2 000 FCFA promo / 8 000 FCFA normal ✓ (dans code)
3. **WhatsApp** : `+229 01 41 50 65 57` ✓ (dans code)
4. **IDs YouTube Vidéos 1, 2, 3** : À fournir
5. **Thumbnails vidéos** : À fournir (ou générer placeholders)
6. **Correction PDF** : Pages 46, 47, 48 défectueuses - exclure de l'aperçu
7. **Personnages protégés** : Remplacer Naruto/Ladybug par héros originaux (visuels)
8. **Garantie remboursement** : Selon conditions Chariow - à confirmer
9. **Moyens paiement réels** : Pour vidéo 3 et FAQ
10. **Domaine final** : Pour SEO/Open Graph
11. **Format vidéos** : 16:9 ou 9:16
12. **Âge exact** : 4-8 ans (confirmé)
13. **Noir et blanc bonus** : Oui/Non