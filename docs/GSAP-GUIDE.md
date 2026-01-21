# 📚 Guide Essentiel GSAP (GreenSock Animation Platform)

> Tout ce qu'il faut savoir pour maîtriser GSAP — gratuit et open source !

---

## 📦 Installation

```bash
npm install gsap
# ou
yarn add gsap
```

### Avec React
```bash
npm install @gsap/react
```

---

## 🚀 Les Bases

### 1. `gsap.to()` — Animer VERS un état
```javascript
gsap.to(".box", {
  x: 100,        // déplacer de 100px à droite
  duration: 1,   // durée en secondes
});
```

### 2. `gsap.from()` — Animer DEPUIS un état
```javascript
gsap.from(".box", {
  opacity: 0,    // commence invisible
  y: -50,        // commence 50px plus haut
  duration: 0.5,
});
```

### 3. `gsap.fromTo()` — Contrôle total (début ET fin)
```javascript
gsap.fromTo(".box",
  { opacity: 0, scale: 0.8 },  // état initial
  { opacity: 1, scale: 1, duration: 0.3 }  // état final
);
```

### 4. `gsap.set()` — Appliquer des propriétés instantanément (sans animation)
```javascript
gsap.set(".box", { x: 0, y: 0, opacity: 1 });
```

---

## 🎯 Propriétés Animables

### Transformation (performant - utilise GPU)
| Propriété | Description | Exemple |
|-----------|-------------|---------|
| `x` | Translation horizontale | `x: 100` ou `x: "50%"` |
| `y` | Translation verticale | `y: -50` |
| `scale` | Échelle uniforme | `scale: 1.5` |
| `scaleX` / `scaleY` | Échelle par axe | `scaleX: 2` |
| `rotation` | Rotation en degrés | `rotation: 360` |
| `rotationX` / `rotationY` | Rotation 3D | `rotationY: 180` |
| `skewX` / `skewY` | Inclinaison | `skewX: 20` |

### Opacité et Visibilité
| Propriété | Description | Exemple |
|-----------|-------------|---------|
| `opacity` | Transparence (0-1) | `opacity: 0.5` |
| `autoAlpha` | opacity + visibility | `autoAlpha: 0` |

### Dimensions et Position
| Propriété | Description | Exemple |
|-----------|-------------|---------|
| `width` / `height` | Dimensions | `width: "50%"` |
| `top` / `left` / `right` / `bottom` | Position | `top: 100` |

### Couleurs et Background
| Propriété | Description | Exemple |
|-----------|-------------|---------|
| `backgroundColor` | Couleur de fond | `backgroundColor: "#ff0000"` |
| `color` | Couleur du texte | `color: "blue"` |
| `borderColor` | Couleur de bordure | `borderColor: "green"` |

---

## ⏱️ Options de Timing

```javascript
gsap.to(".box", {
  x: 100,
  duration: 1,        // durée (secondes)
  delay: 0.5,         // délai avant démarrage
  repeat: 3,          // répéter 3 fois (-1 = infini)
  repeatDelay: 0.2,   // délai entre répétitions
  yoyo: true,         // aller-retour
});
```

---

## 🎢 Easing (Courbes d'accélération)

L'easing rend les animations naturelles !

### Syntaxe
```javascript
gsap.to(".box", { x: 100, ease: "power2.out" });
```

### Types d'Easing
| Type | Description |
|------|-------------|
| `.in` | Démarre lentement |
| `.out` | Finit lentement |
| `.inOut` | Lent au début ET à la fin |

### Easings Populaires
```javascript
ease: "none"          // linéaire (constant)
ease: "power1.out"    // léger ralentissement
ease: "power2.out"    // ralentissement moyen (recommandé!)
ease: "power3.out"    // ralentissement fort
ease: "power4.out"    // ralentissement très fort
ease: "back.out"      // dépasse puis revient
ease: "elastic.out"   // effet élastique
ease: "bounce.out"    // effet rebond
ease: "circ.out"      // courbe circulaire
ease: "expo.out"      // exponentiel
```

### Visualiser les Easings
👉 https://gsap.com/docs/v3/Eases/

---

## 🎬 Timelines — Enchaîner des animations

```javascript
const tl = gsap.timeline();

tl.to(".box1", { x: 100, duration: 0.5 })
  .to(".box2", { y: 50, duration: 0.3 })   // après box1
  .to(".box3", { opacity: 0, duration: 0.2 }); // après box2
```

### Contrôle du positionnement
```javascript
tl.to(".a", { x: 100 })
  .to(".b", { y: 50 }, "<")      // en même temps que la précédente
  .to(".c", { scale: 2 }, ">")   // après la précédente (défaut)
  .to(".d", { rotation: 90 }, "<0.2")  // 0.2s après le début de la précédente
  .to(".e", { opacity: 0 }, "-=0.5")   // 0.5s avant la fin
  .to(".f", { x: 50 }, "+=0.3")  // 0.3s après la fin
  .to(".g", { y: 100 }, 2);      // à exactement 2 secondes
```

### Options de Timeline
```javascript
const tl = gsap.timeline({
  repeat: -1,           // boucle infinie
  yoyo: true,           // aller-retour
  repeatDelay: 1,       // pause entre répétitions
  paused: true,         // démarre en pause
  defaults: {           // valeurs par défaut pour toutes les animations
    duration: 0.5,
    ease: "power2.out"
  }
});
```

### Contrôler une Timeline
```javascript
tl.play();      // jouer
tl.pause();     // pause
tl.resume();    // reprendre
tl.reverse();   // inverser
tl.restart();   // recommencer
tl.seek(2);     // aller à 2 secondes
tl.progress(0.5); // aller à 50%
tl.timeScale(2);  // vitesse x2
tl.kill();      // détruire
```

---

## 🎯 Sélecteurs et Stagger

### Animer plusieurs éléments
```javascript
// Tous les éléments avec la classe .box
gsap.to(".box", { y: 100 });

// Tableau d'éléments
gsap.to([".box1", ".box2", ".box3"], { opacity: 0 });

// Référence directe
gsap.to(document.getElementById("myEl"), { x: 50 });

// React ref
gsap.to(ref.current, { scale: 1.2 });
```

### Stagger — Décalage entre éléments
```javascript
gsap.to(".box", {
  y: 100,
  stagger: 0.2  // 0.2s entre chaque élément
});

// Options avancées
gsap.to(".box", {
  y: 100,
  stagger: {
    amount: 1,      // durée totale du stagger
    from: "center", // depuis le centre ("start", "end", "center", "edges", "random")
    grid: [4, 4],   // grille 4x4
    ease: "power2.in"
  }
});
```

---

## 📞 Callbacks (Événements)

```javascript
gsap.to(".box", {
  x: 100,
  onStart: () => console.log("Démarré !"),
  onUpdate: () => console.log("En cours..."),
  onComplete: () => console.log("Terminé !"),
  onRepeat: () => console.log("Répétition !"),
  onReverseComplete: () => console.log("Reverse terminé !"),
});
```

### Avec paramètres
```javascript
gsap.to(".box", {
  x: 100,
  onComplete: (msg) => console.log(msg),
  onCompleteParams: ["Animation finie !"]
});
```

---

## ⚛️ GSAP avec React

### Installation
```bash
npm install gsap @gsap/react
```

### Hook `useGSAP`
```jsx
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function MyComponent() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Animations ici - cleanup automatique !
    gsap.to(".box", { x: 100 });
  }, { scope: containerRef }); // scope optionnel

  return (
    <div ref={containerRef}>
      <div className="box">Hello</div>
    </div>
  );
}
```

### Avec dépendances
```jsx
useGSAP(() => {
  if (isOpen) {
    gsap.to(".modal", { opacity: 1 });
  }
}, [isOpen]); // re-exécute quand isOpen change
```

### Cleanup manuel (si nécessaire)
```jsx
useGSAP(() => {
  const tl = gsap.timeline();
  tl.to(".box", { x: 100 });
  
  return () => {
    tl.kill(); // nettoyage manuel
  };
}, []);
```

---

## 🖱️ Plugin Draggable (Gratuit !)

### Installation
```javascript
import { Draggable } from "gsap/draggable";
gsap.registerPlugin(Draggable);
```

### Utilisation basique
```javascript
Draggable.create(".box", {
  type: "x,y",  // directions autorisées
});
```

### Options complètes
```javascript
Draggable.create(".box", {
  type: "x,y",           // "x", "y", "x,y", "rotation"
  bounds: "#container",  // limites (élément, window, ou {top, left, width, height})
  inertia: true,         // effet d'inertie (nécessite InertiaPlugin - payant)
  cursor: "grab",        // curseur au survol
  activeCursor: "grabbing", // curseur pendant le drag
  edgeResistance: 0.5,   // résistance aux bords (0-1)
  dragResistance: 0.5,   // résistance au drag
  
  // Callbacks
  onPress: () => {},     // au clic
  onDragStart: () => {}, // début du drag
  onDrag: () => {},      // pendant le drag
  onDragEnd: () => {},   // fin du drag
  onRelease: () => {},   // relâchement
  onClick: () => {},     // clic sans drag
});
```

### Récupérer l'instance
```javascript
const [draggable] = Draggable.create(".box", { type: "x,y" });

// Propriétés utiles
draggable.x;        // position X actuelle
draggable.y;        // position Y actuelle
draggable.isDragging; // en cours de drag ?
draggable.target;   // élément ciblé

// Méthodes
draggable.enable();   // activer
draggable.disable();  // désactiver
draggable.kill();     // détruire
```

---

## 📜 Plugin ScrollTrigger (Gratuit !)

### Installation
```javascript
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
```

### Utilisation basique
```javascript
gsap.to(".box", {
  x: 500,
  scrollTrigger: {
    trigger: ".box",    // élément déclencheur
    start: "top center", // début de l'animation
    end: "bottom center", // fin de l'animation
    scrub: true,         // lie l'animation au scroll
    markers: true,       // affiche les marqueurs (debug)
  }
});
```

### Options principales
```javascript
scrollTrigger: {
  trigger: ".element",
  start: "top center",    // "top/center/bottom" "top/center/bottom/px/%"
  end: "+=500",           // relatif ou absolu
  scrub: true,            // true, false, ou nombre (smoothing)
  pin: true,              // épingle l'élément
  pinSpacing: false,      // espace pour le pin
  toggleActions: "play pause resume reset",
  // onEnter onLeave onEnterBack onLeaveBack
  toggleClass: "active",  // ajoute/retire une classe
  onEnter: () => {},
  onLeave: () => {},
  onEnterBack: () => {},
  onLeaveBack: () => {},
  onUpdate: (self) => console.log(self.progress),
}
```

---

## 🔧 Utilitaires GSAP

### `gsap.utils.toArray()`
```javascript
const boxes = gsap.utils.toArray(".box");
boxes.forEach(box => gsap.to(box, { x: 100 }));
```

### `gsap.utils.random()`
```javascript
gsap.utils.random(0, 100);           // nombre entre 0 et 100
gsap.utils.random([1, 5, 10]);       // élément aléatoire du tableau
gsap.utils.random(0, 100, 5);        // multiple de 5 entre 0 et 100
gsap.utils.random(0, 100, true);     // retourne une fonction
```

### `gsap.utils.clamp()`
```javascript
const clamp = gsap.utils.clamp(0, 100);
clamp(150); // 100
clamp(-20); // 0
```

### `gsap.utils.mapRange()`
```javascript
const map = gsap.utils.mapRange(0, 100, 0, 1);
map(50); // 0.5
```

### `gsap.utils.interpolate()`
```javascript
const interp = gsap.utils.interpolate(0, 100);
interp(0.5); // 50

// Avec couleurs
const colorInterp = gsap.utils.interpolate("red", "blue");
colorInterp(0.5); // couleur entre rouge et bleu
```

---

## 💰 Plugins Gratuits vs Payants

### ✅ Gratuits (Core)
- `gsap.to()`, `gsap.from()`, `gsap.fromTo()`, `gsap.set()`
- `gsap.timeline()`
- **ScrollTrigger**
- **Draggable**
- **TextPlugin**
- **ScrollToPlugin**
- **Observer**
- **MotionPathPlugin**
- **EaselPlugin**
- **PixiPlugin**

### 💵 Payants (Club GreenSock)
- **SplitText** — diviser le texte en caractères/mots/lignes
- **MorphSVGPlugin** — morphing de formes SVG
- **DrawSVGPlugin** — dessiner des SVG progressivement
- **InertiaPlugin** — physique d'inertie pour Draggable
- **ScrambleTextPlugin** — effet de texte brouillé
- **GSDevTools** — outils de debug

---

## 🎯 Bonnes Pratiques

### 1. Toujours enregistrer les plugins
```javascript
gsap.registerPlugin(ScrollTrigger, Draggable);
```

### 2. Utiliser `will-change` avec parcimonie
```css
.animating {
  will-change: transform, opacity;
}
```

### 3. Préférer les transforms (GPU accelerated)
```javascript
// ✅ Bon (GPU)
gsap.to(".box", { x: 100, y: 50, scale: 1.2, rotation: 45 });

// ❌ Moins bon (CPU)
gsap.to(".box", { left: 100, top: 50, width: "120%", marginLeft: 20 });
```

### 4. Nettoyer les animations
```javascript
// Dans React avec useGSAP - automatique !
// Sinon :
const tl = gsap.timeline();
// ... plus tard
tl.kill();
```

### 5. Utiliser `defaults` dans les timelines
```javascript
const tl = gsap.timeline({
  defaults: { duration: 0.5, ease: "power2.out" }
});
```

---

## 📚 Ressources

- **Documentation officielle** : https://gsap.com/docs/v3/
- **Easing Visualizer** : https://gsap.com/docs/v3/Eases/
- **Cheat Sheet** : https://gsap.com/cheatsheet/
- **Forum GreenSock** : https://gsap.com/community/
- **CodePen GSAP** : https://codepen.io/GreenSock

---

*Guide créé pour le projet my-portfolio — Janvier 2026* ✨
