# DevFolio - Script de Deploy Automático

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "   DevFolio - Deploy Automation" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# 1. Verificar que estamos en el directorio correcto
if (-not (Test-Path "package.json")) {
    Write-Host "ERROR: Ejecuta este script desde la carpeta devfolio/" -ForegroundColor Red
    exit 1
}

# 2. Verificar .env.local
if (-not (Test-Path ".env.local")) {
    Write-Host "`n[1/5] CREANDO .env.local desde template..." -ForegroundColor Yellow
    Copy-Item ".env.local.example" ".env.local"
    Write-Host "  EDITAME: .env.local con tus claves de Supabase, Stripe y GitHub OAuth" -ForegroundColor Red
    Write-Host "  Luego ejecuta este script de nuevo." -ForegroundColor Red
    exit 1
}

Write-Host "`n[1/5] .env.local encontrado" -ForegroundColor Green

# 3. Verificar que las variables esenciales están
$envContent = Get-Content ".env.local"
$required = @("NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "GITHUB_CLIENT_ID", "GITHUB_CLIENT_SECRET", "STRIPE_SECRET_KEY")
$missing = @()
foreach ($var in $required) {
    $match = $envContent | Select-String "$var="
    if (-not ($match -and $match.Line -notmatch "$var=$")) {
        $missing += $var
    }
}

if ($missing.Count -gt 0) {
    Write-Host "`n[2/5] FALTAN VARIABLES:" -ForegroundColor Red
    foreach ($m in $missing) {
        Write-Host "  - $m" -ForegroundColor Red
    }
    Write-Host "Completa .env.local y ejecuta de nuevo." -ForegroundColor Yellow
    exit 1
}

Write-Host "[2/5] Variables de entorno OK" -ForegroundColor Green

# 4. Build de prueba
Write-Host "`n[3/5] Ejecutando build de prueba..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: El build falló. Revisa los errores." -ForegroundColor Red
    exit 1
}
Write-Host "[3/5] Build exitoso" -ForegroundColor Green

# 5. Git: commit si hay cambios
Write-Host "`n[4/5] Preparando git..." -ForegroundColor Yellow
git add -A
$status = git status --porcelain
if ($status) {
    git commit -m "Deploy $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
    Write-Host "  Commit creado" -ForegroundColor Green
} else {
    Write-Host "  Sin cambios nuevos" -ForegroundColor Green
}

# 6. Deploy a Vercel
Write-Host "`n[5/5] Desplegando a Vercel..." -ForegroundColor Yellow
Write-Host "  (Necesitarás autenticarte la primera vez)" -ForegroundColor Cyan

npx vercel --prod

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n======================================" -ForegroundColor Green
    Write-Host "   DEPLOY EXITOSO" -ForegroundColor Green
    Write-Host "======================================" -ForegroundColor Green
} else {
    Write-Host "`nEl deploy requiere autenticación manual." -ForegroundColor Yellow
    Write-Host "Ejecuta: npx vercel login" -ForegroundColor Cyan
    Write-Host "Luego:   npx vercel --prod" -ForegroundColor Cyan
}
