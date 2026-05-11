# DevFolio

Portfolio automático para developers. Conecta tu GitHub y obtén un portfolio profesional impresionante que se actualiza solo.

## Stack

- **Frontend**: Next.js 16 + React + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Base de datos**: Supabase (PostgreSQL)
- **Autenticación**: GitHub OAuth
- **Pagos**: Stripe
- **Hosting**: Vercel (free tier)

## Requisitos

- Node.js 18+
- Cuenta gratuita en [Supabase](https://supabase.com)
- Cuenta gratuita en [Stripe](https://stripe.com)
- GitHub OAuth App registrada

## Setup

### 1. Clonar e instalar

```bash
git clone <repo> devfolio
cd devfolio
npm install
```

### 2. Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ve a SQL Editor y pega el contenido de `supabase-schema.sql`
3. Ve a Project Settings > API y copia:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role key` → `SUPABASE_SERVICE_ROLE_KEY`

### 3. Configurar GitHub OAuth

1. Ve a GitHub Settings > Developer settings > OAuth Apps > New OAuth App
2. Homepage URL: `http://localhost:3000`
3. Authorization callback URL: `http://localhost:3000/api/auth/callback`
4. Copia `Client ID` → `GITHUB_CLIENT_ID`
5. Genera y copia `Client Secret` → `GITHUB_CLIENT_SECRET`

### 4. Configurar Stripe

1. Crea una cuenta en [Stripe](https://stripe.com)
2. Ve a Products > Add Product y crea 3 productos:
   - Pro Monthly: $5/mes
   - Pro Yearly: $49/año
   - Lifetime: $79 (one-time)
3. Copia los Price IDs
4. Ve a Developers > API Keys y copia `Secret Key` → `STRIPE_SECRET_KEY`
5. Ve a Developers > Webhooks > Add endpoint:
   - URL: `http://localhost:3000/api/stripe/webhook`
   - Events: `checkout.session.completed`, `customer.subscription.deleted`
   - Copia el `Signing secret` → `STRIPE_WEBHOOK_SECRET`

### 5. Variables de entorno

Copia `.env.local.example` a `.env.local` y completa todas las variables.

### 6. Ejecutar

```bash
npm run dev
```

Abre `http://localhost:3000`

## Estructura del proyecto

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── [username]/page.tsx   # Portfolio público (SSR)
│   ├── dashboard/            # Panel de control (protegido)
│   └── api/                  # API routes
├── components/
│   ├── landing/              # Componentes de landing page
│   ├── portfolio/            # Portfolio themes, sections, shared
│   └── ui/                   # Componentes reutilizables
├── lib/                      # Utilidades (supabase, stripe, github)
└── middleware.ts             # Protección de rutas
```

## Planes

| Feature | Free | Pro ($5/mes) | Lifetime ($79) |
|---------|------|--------------|-----------------|
| Tema Cosmic | ✅ | ✅ | ✅ |
| Tema Minimal | - | ✅ | ✅ |
| Tema Bold | - | ✅ | ✅ |
| Subdominio | ✅ | ✅ | ✅ |
| Dominio personalizado | - | ✅ | ✅ |
| Proyectos | 3 | Ilimitados | Ilimitados |
| AI bio | - | ✅ | ✅ |
| Export PDF | - | ✅ | ✅ |
| Analytics | - | ✅ | ✅ |
| Sin marca | - | ✅ | ✅ |

## Despliegue

1. Sube a GitHub
2. Conecta con [Vercel](https://vercel.com) (importa el repo)
3. Agrega todas las variables de entorno en Vercel
4. Actualiza las URLs en GitHub OAuth y Stripe webhooks con la URL de producción
5. Deploy automático en cada push

## Licencia

MIT
