# 🪐 Solaris Web Panel — Next.js

Frontend panel pentru sistemul Solaris. Built cu Next.js 14, Tailwind CSS, Supabase Auth.

## Structura

```
app/
  auth/             → Login / Register / Discord OAuth
  dashboard/
    page.js         → Stats + licențe recente
    licenses/       → Toate licențele
    redeem/         → Activare cheie
    products/       → Produse + modal cumpărare
  api/
    keys/redeem/    → POST — activează o cheie
    keys/[key]/     → GET  — validare cheie (pentru game menu)
components/
  Sidebar.js        → Navigare laterală
  Topbar.js         → Header cu status
  SolarisLogo.js    → Logo SVG
lib/
  supabase-client.js  → Client pentru browser
  supabase-server.js  → Client pentru server/API routes
```

---

## Setup Rapid

### 1. Supabase Auth — activează Discord OAuth
1. Mergi la **Supabase → Authentication → Providers → Discord**
2. Activează-l
3. Pune `Client ID` și `Client Secret` din Discord Developer Portal
4. Callback URL: `https://your-project.supabase.co/auth/v1/callback`
5. Adaugă în Discord OAuth2 Redirects: URL-ul de mai sus

### 2. Clonează și instalează
```bash
git clone https://github.com/yourusername/solaris-web
cd solaris-web
npm install
```

### 3. Configurează variabilele
```bash
cp .env.local.example .env.local
# Editează .env.local cu datele tale
```

Variabile necesare:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...          # anon key din Supabase → Settings → API
NEXT_PUBLIC_DISCORD_CLIENT_ID=...
DISCORD_CLIENT_SECRET=...
NEXT_PUBLIC_SITE_URL=https://yourdomain.dev

NEXT_PUBLIC_PAYPAL_LINK=https://paypal.me/yourusername
NEXT_PUBLIC_PAYPAL_EMAIL=your@email.com
NEXT_PUBLIC_BANK_IBAN=RO49 AAAA 0000 0000 0000 0000
NEXT_PUBLIC_BANK_NAME=Numele Tau
NEXT_PUBLIC_BANK_DETAILS=Banca Transilvania
```

### 4. Deploy pe Vercel
```bash
npm install -g vercel
vercel
# urmează pașii — detectează automat Next.js
```

Sau:
1. Push pe GitHub
2. Mergi pe vercel.com → New Project → Import GitHub repo
3. Adaugă env vars în Vercel → Settings → Environment Variables
4. Deploy automat la fiecare push

### 5. Conectează domeniul .dev
În Vercel → Settings → Domains → Add Domain → `yourdomain.dev`
Adaugă recordul CNAME în registrar-ul tău:
```
CNAME  @  cname.vercel-dns.com
```

---

## API Endpoints

| Method | Path | Auth | Descriere |
|---|---|---|---|
| POST | `/api/keys/redeem` | Supabase session | Activează o cheie |
| GET | `/api/keys/[key]?hwid=...` | — | Validează cheie (pentru game menu) |

---

## Cum funcționează fluxul complet

1. User cumpără → vede modal cu PayPal/bank transfer
2. Plătește și trimite dovada în Discord
3. Admin confirmă → folosește `/deliver @user product duration` în Discord
4. Botu generează cheia și o trimite prin DM automat
5. User intră pe panel → Redeem Key → activează
6. Game menu face request la `/api/keys/[key]?hwid=HWID` pentru verificare
