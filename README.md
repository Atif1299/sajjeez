# Sajjeez

Exact clone rebuild of the Sajjeez restaurant storefront (menu, deals, cart, WhatsApp checkout, owner portal).

Live source reference: https://sajjeez.vercel.app/

## Stack

- Next.js 14 App Router + Tailwind CSS  
- Fonts: DM Sans, Outfit, Baloo 2  
- Brand CSS vars (yellow / red / cream / charcoal)  
- Cart + orders in `localStorage` (`sajjeez_cart_v1`, `sajjeez_orders_v1`, `sajjeez_customer_v1`)  
- Images copied from the live site into `public/`

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000 — Admin: http://localhost:3000/admin

## Production build

```bash
npm run build
npm start
```

## GitHub

https://github.com/Atif1299/sajjeez

## Deploy on Render → https://sajjeez.onrender.com

`render.yaml` is in the repo root (Blueprint).

### Option A — Dashboard (recommended)

1. Sign in at https://dashboard.render.com  
2. **New → Blueprint** → connect GitHub → select `Atif1299/sajjeez`  
3. Apply the Blueprint (service name **`sajjeez`**)  
4. Wait for the first deploy  

### Option B — API script

1. Create an API key: https://dashboard.render.com/u/settings#api-keys  
2. Run:

```bash
export RENDER_API_KEY=rnd_...
bash scripts/deploy-render.sh
```

Service name **`sajjeez`** → public URL **https://sajjeez.onrender.com**
