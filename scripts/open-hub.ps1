. "$PSScriptRoot/common.ps1"

Write-Step "Validando pre-requisitos..."
Assert-Prerequisites

Ensure-Dependencies

Write-Step "Iniciando Game Hub no navegador..."
Invoke-Pnpm -Arguments @("dev", "--", "--open")
