# Magical Marble Plugin

Een geavanceerde marble visualisatie met cursor effecten, animaties en kleurveranderingen. Deze plugin is ontworpen om te dienen als conversational marble met toekomstige integratie voor ElevenLabs spraak en motion.

## Features

### 🎨 Visuele Effecten
- **Cursor Trail Effect**: Een vloeiende trail die de muisbeweging volgt
- **Kleurverandering**: De marble verandert van kleur bij elke klik
- **Achtergrond Gradient**: De achtergrond past zich aan aan de marble kleur
- **Hover & Click Animaties**: Interactieve feedback bij gebruikersinteractie
- **Auto-rotatie**: De marble draait automatisch voor een dynamisch effect

### 🔧 Technische Features
- **Three.js Shader**: Geavanceerde volumetrische effecten
- **React Three Fiber**: Moderne React integratie met Three.js
- **Framer Motion**: Vloeiende animaties en transitions
- **Responsive Design**: Werkt op alle schermformaten

## Installatie

1. **Dependencies installeren:**
   ```bash
   npm install
   ```

2. **Development server starten:**
   ```bash
   npm run dev
   ```

3. **Productie build maken:**
   ```bash
   npm run build
   ```

## Gebruik

### Basis Gebruik
- **Klik** op de marble om van kleur te veranderen
- **Hover** over de marble voor visuele feedback
- **Beweeg** de muis om het cursor trail effect te zien

### Interactie
- De marble roteert automatisch
- Elke klik verandert de kleur en achtergrond
- Cursor trail volgt muisbewegingen
- Hover effecten geven visuele feedback

## Toekomstige Integraties

### ElevenLabs Integratie
De marble is voorbereid voor integratie met ElevenLabs voor:
- **Spraak**: Aanpassing van intonatie en toon
- **Motion**: Bewegingen gebaseerd op spraakpatronen
- **Conversational AI**: Interactieve gesprekken

### Geplande Features
- [ ] Spraak-gebaseerde kleurveranderingen
- [ ] Motion tracking voor marble bewegingen
- [ ] Voice-controlled interacties
- [ ] Real-time spraak analyse
- [ ] Emotie-gebaseerde visuele effecten

## Technische Details

### Shader Effecten
- **Volumetrische Rendering**: Geavanceerde 3D effecten
- **Displacement Mapping**: Dynamische oppervlakte vervorming
- **Ray Marching**: Realistische lichteffecten
- **Color Blending**: Vloeiende kleurovergangen

### Performance
- **Optimized Rendering**: Efficiënte GPU gebruik
- **Smooth Animations**: 60fps animaties
- **Memory Management**: Geoptimaliseerd geheugengebruik

## Bestandsstructuur

```
├── src/
│   ├── App.jsx          # Hoofdcomponent met marble visualisatie
│   └── main.jsx         # React entry point
├── public/
│   ├── noise.jpg        # Height map texture
│   └── noise3D.jpg      # Displacement map texture
├── dist/                # Gecompileerde versie (origineel)
├── package.json         # Dependencies en scripts
├── vite.config.js       # Build configuratie
└── README.md           # Deze documentatie
```

## Dependencies

- **React 18**: Moderne React functionaliteiten
- **Three.js**: 3D graphics en rendering
- **React Three Fiber**: React wrapper voor Three.js
- **Framer Motion**: Animatie library
- **Vite**: Snelle build tool

## Development

### Scripts
- `npm run dev` - Start development server
- `npm run build` - Maak productie build
- `npm run preview` - Preview productie build

### Hot Reload
De development server ondersteunt hot reload voor snelle ontwikkeling.

## Licentie

MIT License - Vrij te gebruiken en aan te passen.

## Support

Voor vragen of problemen, neem contact op met het development team.

---

**Belangrijk**: Deze versie behoudt alle bestaande functionaliteit van de originele marble visualisatie en voegt alleen nieuwe effecten toe zonder bestaande code aan te passen.