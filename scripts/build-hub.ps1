. "$PSScriptRoot/common.ps1"

Write-Step "Validando pre-requisitos..."
Assert-Prerequisites

Ensure-Dependencies

Write-Step "Gerando build de producao do Game Hub..."
Invoke-Pnpm -Arguments @("build")

Write-Success "Build concluida. Arquivos gerados em dist/."
