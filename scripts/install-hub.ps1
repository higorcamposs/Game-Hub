. "$PSScriptRoot/common.ps1"

Write-Step "Validando pre-requisitos..."
Assert-Prerequisites

Ensure-Dependencies

Write-Step "Executando verificacao de tipos..."
Invoke-Pnpm -Arguments @("typecheck")

Write-Success "Instalacao concluida."
Write-Host ""
Write-Host "Proximos passos:" -ForegroundColor Yellow
Write-Host "  1. Execute: corepack pnpm start" -ForegroundColor Yellow
Write-Host "  2. Ou use o atalho: abrir-hub.bat" -ForegroundColor Yellow
