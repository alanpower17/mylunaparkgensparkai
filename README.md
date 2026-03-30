# 🎡 MyLunaPark — Web App PWA

**MyLunaPark** è una Progressive Web App professionale per la gestione di luna park e coupon. Costruita con React (Vite), Firebase e Tailwind CSS.

---

## 🎨 Design System "Starry Night"

| Elemento | Valore |
|----------|--------|
| Sfondo | `#020617` (Slate-950) + stelle animate |
| Brand gradient | `linear-gradient(135deg, #00FFFF, #4A90D9, #22D3EE)` |
| Testi primari | `#FFBF00` (Giallo Ambra) |
| Accenti | `#00FFFF` (Ciano Neon) |
| Successo | `#22C55E` (Verde) |
| Viola (Organizzatore) | `#7C3AED` |
| Font titoli | Orbitron (monospace) |
| Font testo | Inter |

---

## 🏗️ Architettura

```
src/
├── components/          # Componenti riutilizzabili
│   ├── Navbar.jsx       # Header dinamico con menu ruolo
│   ├── ParkCard.jsx     # Card luna park (con geolocalizzazione)
│   ├── CouponCard.jsx   # Card coupon con logica riscatto
│   ├── AntiScreenshotModal.jsx  # Overlay anti-screenshot con timer
│   ├── QRCodeModal.jsx  # QR Code con countdown 15min
│   ├── StarryBackground.jsx     # Sfondo stellato animato
│   ├── LoadingSpinner.jsx
│   └── Toast.jsx        # Sistema notifiche toast
│
├── pages/               # Pagine dell'app
│   ├── HomePage.jsx     # Listing parchi con ricerca e ordinamento
│   ├── AuthPage.jsx     # Login + Registrazione (GDPR-compliant)
│   ├── ParkDetailPage.jsx       # Dettaglio parco + lista coupon
│   ├── ProfilePage.jsx  # Profilo utente con gamification
│   ├── PrivacyPage.jsx  # Privacy Policy GDPR
│   ├── OrganizerDashboard.jsx   # Dashboard organizzatore
│   ├── ManagerDashboard.jsx     # Dashboard gestore giostra
│   ├── AdminPanel.jsx   # Pannello admin
│   └── NotFoundPage.jsx
│
├── hooks/               # Custom React Hooks
│   ├── useAuth.js       # Hook per contesto autenticazione
│   ├── useGeolocation.js        # Hook geolocalizzazione
│   └── useCountdown.js  # Hook timer countdown
│
├── services/            # Servizi Firebase
│   ├── firebase.js      # Configurazione Firebase
│   ├── authService.js   # Autenticazione e profili utente
│   ├── parkService.js   # CRUD luna park
│   ├── couponService.js # CRUD coupon + riscatti
│   └── adminService.js  # Funzioni admin
│
└── contexts/
    └── AuthContext.jsx  # Provider autenticazione globale
```

---

## 👥 Sistema Ruoli (4 livelli)

| Ruolo | Accesso | Colore |
|-------|---------|--------|
| **Admin** | Totale - approva parchi, gestisce blacklist | Rosso |
| **Organizzatore** | Gestisce parchi e coupon del suo team | Viola |
| **Gestore Giostra** | Modifica il suo coupon + scanner QR | Ciano |
| **Cliente (ParkLover)** | Naviga, salva preferiti, riscatta coupon | Giallo |

> **Nota**: L'Admin è settato solo manualmente da Firebase Console/DB

---

## 🚀 Funzionalità Implementate

### ✅ Autenticazione & GDPR
- [x] Registrazione con selezione ruolo (3 pulsanti toggle)
- [x] Login/Logout
- [x] Checkbox privacy obbligatorio con timestamp in Firestore
- [x] Eliminazione account con ri-autenticazione
- [x] Privacy Policy completa GDPR

### ✅ Homepage & Navigazione
- [x] Sfondo Starry Night con stelle animate
- [x] Barra ricerca filtro istantaneo Nome/Città
- [x] Ordinamento: Preferiti → Più vicini (Haversine) → Data recente
- [x] Card 16:9 con cuore preferiti
- [x] Blocco parchi privati per guest (coupon sfocati + banner)
- [x] Menu hamburger dinamico per ruolo

### ✅ Gestione Coupon
- [x] Validazione Semplice: Anti-Screenshot modal con timer digitale 5min
- [x] Validazione QR Code: Genera QR con countdown 15min
- [x] Cooldown configurabile per parco
- [x] Contatore riscatti per utente
- [x] Storico riscatti in Firestore

### ✅ Dashboard Organizzatore
- [x] Listing parchi con status (pending/approved/rejected)
- [x] Creazione parco (si blocca se c'è già un pending)
- [x] Copia link Google Form precompilato per giostrai
- [x] Sincronizzazione One-Click da Google Sheets JSON
- [x] Importazione con mapping colonne rigido + fail-safe
- [x] Toggle: Accesso Pubblico/Privato
- [x] Toggle: Validazione Semplice/QR Code
- [x] Gestisci Team (aggiunge organizzatori al parco)
- [x] CRUD coupon manuali
- [x] Assegnazione Gestore Giostra a coupon

### ✅ Dashboard Gestore Giostra
- [x] Lista coupon assegnati
- [x] Scanner QR fotocamera (html5-qrcode)
- [x] Inserimento manuale codice QR
- [x] Modifica autonoma: immagine, sconto, descrizione
- [x] Richiesta gestione coupon con anti-spam ban 3 giorni

### ✅ Pannello Admin
- [x] Dashboard metrics (parchi/utenti/organizzatori/riscatti)
- [x] Workflow approvazione parchi (Approva/Modifica/Rifiuta)
- [x] Inserimento URL Foglio Google all'approvazione
- [x] Gestione URL questionario feedback per parco
- [x] Hard Delete cascade (parco + coupon + redemptions)
- [x] Blacklist organizzatori (disabilita tutti i parchi)
- [x] Gestione richieste Gestore Giostra

### ✅ Area Cliente (Profilo)
- [x] Sistema livelli: Bronzo (0-10) / Argento (11-30) / Oro (31+)
- [x] Barra progresso verso livello successivo
- [x] Contatore coupon riscattati
- [x] Lista parchi preferiti
- [x] Toggle notifiche (Avvisi Apertura / Eventi Speciali)
- [x] Link questionario (appare solo se l'Admin ha configurato feedbackUrl)

### ✅ PWA & Sicurezza
- [x] Manifest PWA completo
- [x] Service Worker con caching e notifiche push
- [x] Regole Firestore rigide per tutti i ruoli
- [x] Indici Firestore ottimizzati
- [x] Mobile-first responsive design
- [x] Zero-Footprint UI (nasconde elementi senza dati)

---

## ⚙️ Setup & Deploy

### 1. Prerequisiti
```bash
node >= 18
npm >= 9
```

### 2. Installazione
```bash
npm install
```

### 3. Configurazione Firebase
```bash
cp .env.example .env
# Inserisci le credenziali Firebase nel file .env
```

**Credenziali necessarie** (da Firebase Console > Impostazioni progetto):
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

### 4. Configurazione Firebase Progetto
Nella Firebase Console, abilita:
- **Authentication** → Email/Password
- **Firestore Database** → Crea database in modalità produzione
- **Storage** (per future feature upload immagini)

**Deploy regole Firestore:**
```bash
firebase login
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
```

### 5. Dev Server
```bash
npm run dev
```

### 6. Build produzione
```bash
CI=false npm run build
```

### 7. Deploy Firebase Hosting
```bash
firebase deploy --only hosting
```

### 8. Deploy Vercel
Collega il repository a Vercel, imposta le variabili d'ambiente e usa:
- Build command: `CI=false npm run build`
- Output directory: `dist`

---

## 🔑 Creazione Admin (Manuale)

1. Registra un account normale nell'app
2. Vai su Firebase Console > Firestore
3. Naviga a `users/{uid}`
4. Modifica il campo `role` da `cliente` a `admin`

---

## 🗄️ Struttura Firestore

### Collezione: `users`
```
{
  uid: string,
  email: string,
  displayName: string,
  role: 'admin' | 'organizzatore' | 'gestore' | 'cliente',
  privacyConsent: boolean,
  privacyConsentTimestamp: Timestamp,
  favorites: string[],  // array di parkId
  totalRedemptions: number,
  notifications: { aperturaAvvisi: boolean, eventiSpeciali: boolean },
  requestBanUntil: Timestamp | null,
  isBlacklisted: boolean,
  createdAt: Timestamp
}
```

### Collezione: `lunaParks`
```
{
  name: string,
  city: string,
  imageUrl: string,
  address: string,
  lat: number,  // latitudine (opzionale)
  lng: number,  // longitudine (opzionale)
  ownerId: string,
  organizerIds: string[],  // array di uid organizzatori
  status: 'pending' | 'approved' | 'rejected',
  isPrivate: boolean,
  validationType: 'simple' | 'qr',
  cooldownHours: number,
  customSheetUrl: string,  // URL foglio Google JSON
  feedbackUrl: string,     // URL Google Form feedback
  facebook: string,
  instagram: string,
  website: string,
  isBlacklisted: boolean,
  createdAt: Timestamp,
  approvedAt: Timestamp
}
```

### Collezione: `coupons`
```
{
  parkId: string,
  attractionName: string,
  discount: string,
  holderName: string,
  imageUrl: string,
  manualImageUrl: string,    // override manuale
  manualDiscount: string,    // override manuale
  manualDescription: string, // override manuale
  description: string,
  gestoreId: string | null,
  gestoreEmail: string,
  isActive: boolean,
  redemptionCount: number,
  createdAt: Timestamp
}
```

### Collezione: `redemptions`
```
{
  userId: string,
  couponId: string,
  parkId: string,
  redeemedAt: Timestamp,
  status: 'completed',
  validationType: 'simple' | 'qr',
  qrToken: string  // solo per validazione QR
}
```

### Collezione: `qrRedemptions`
```
{
  userId: string,
  couponId: string,
  token: string,
  status: 'pending' | 'validated' | 'expired',
  createdAt: Timestamp,
  expiresAt: Timestamp,  // +15 minuti
  validatedAt: Timestamp
}
```

### Collezione: `gestoreRequests`
```
{
  gestoreId: string,
  gestoreEmail: string,
  couponId: string,
  parkId: string,
  status: 'pending' | 'approved' | 'rejected',
  createdAt: Timestamp
}
```

---

## 📱 Percorsi URL

| Percorso | Pagina | Accesso |
|----------|--------|---------|
| `/` | Homepage (listing parchi) | Tutti |
| `/auth` | Login/Registrazione | Solo guest |
| `/auth?mode=register` | Registrazione diretta | Solo guest |
| `/parco/:parkId` | Dettaglio parco + coupon | Tutti |
| `/parco/:parkId?locked=true` | Parco privato bloccato | Guest |
| `/profilo` | Profilo utente | Autenticati |
| `/dashboard` | Dashboard Organizzatore | Organizzatore + Admin |
| `/dashboard-gestore` | Dashboard Gestore | Gestore + Admin |
| `/admin` | Pannello Admin | Solo Admin |
| `/privacy` | Privacy Policy | Tutti |

---

## 🔗 Integrazione Google Sheets

### Setup Google Form
1. Crea un Google Form con questi campi nell'ordine:
   - **Campo A** (Timestamp automatico)
   - **Campo B**: Park ID (precompilato via URL)
   - **Campo C**: Nome Attrazione
   - **Campo D**: Valore Sconto
   - **Campo E**: Nome Titolare
   - **Campo F**: URL Immagine

2. Configura il Form ID in `src/pages/OrganizerDashboard.jsx`:
```javascript
const GOOGLE_FORM_BASE_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?usp=pp_url&entry.XXXXXX=';
```

3. Collega il Form a un Google Sheet
4. Pubblica il Sheet come JSON (File > Pubblica sul web > JSON)
5. L'Admin inserisce l'URL JSON al momento dell'approvazione

---

## 🔧 Funzionalità Future Raccomandate

- [ ] Upload immagini via Firebase Storage
- [ ] Notifiche push FCM complete (backend Cloud Functions)
- [ ] Mappa interattiva luna park (Google Maps API)
- [ ] Sistema recensioni e rating
- [ ] Report analytics per organizzatori
- [ ] Coupon con QR code già stampato (PDF)
- [ ] Multi-lingua (i18n)
- [ ] Dark/Light mode toggle
- [ ] Coordinate GPS automatiche (geocoding API)

---

## 📦 Dipendenze Principali

| Pacchetto | Versione | Utilizzo |
|-----------|----------|---------|
| react | ^18.2.0 | UI Framework |
| react-router-dom | ^6.21.1 | Routing |
| firebase | ^10.7.1 | Backend (Auth/Firestore) |
| qrcode.react | ^3.1.0 | Generazione QR Code |
| html5-qrcode | ^2.3.8 | Scanner QR fotocamera |
| lucide-react | ^0.307.0 | Icone leggere |
| tailwindcss | ^3.4.0 | Styling |
| vite | ^5.0.8 | Build tool |

---

*Sviluppato con ❤️ per la community dei luna park italiani* 🎡🌙
