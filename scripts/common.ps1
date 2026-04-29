$ErrorActionPreference = "Stop"

$script:RepoRoot = Split-Path -Parent $PSScriptRoot

function Get-RepoRoot {
  return $script:RepoRoot
}

function Write-Step {
  param(
    [Parameter(Mandatory = $true)]
    [string]$Message
  )

  Write-Host "[Game Hub] $Message" -ForegroundColor Cyan
}

function Write-Success {
  param(
    [Parameter(Mandatory = $true)]
    [string]$Message
  )

  Write-Host "[Game Hub] $Message" -ForegroundColor Green
}

function Assert-Command {
  param(
    [Parameter(Mandatory = $true)]
    [string]$Name,
    [Parameter(Mandatory = $true)]
    [string]$InstallHint
  )

  if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
    throw "Comando '$Name' nao encontrado. $InstallHint"
  }
}

function Assert-Prerequisites {
  Assert-Command -Name "node" -InstallHint "Instale o Node.js LTS 20+ e tente novamente."
  Assert-Command -Name "corepack" -InstallHint "Atualize o Node.js para uma versao com Corepack habilitado."
}

function Invoke-Pnpm {
  param(
    [Parameter(Mandatory = $true)]
    [string[]]$Arguments
  )

  Push-Location (Get-RepoRoot)
  try {
    & corepack pnpm @Arguments

    if ($LASTEXITCODE -ne 0) {
      throw "Falha ao executar: corepack pnpm $($Arguments -join ' ')"
    }
  }
  finally {
    Pop-Location
  }
}

function Ensure-Dependencies {
  param(
    [switch]$Force
  )

  $nodeModulesPath = Join-Path (Get-RepoRoot) "node_modules"

  if ($Force -or -not (Test-Path $nodeModulesPath)) {
    Write-Step "Instalando dependencias do launcher..."
    Invoke-Pnpm -Arguments @("install")
    return
  }

  Write-Step "Dependencias ja instaladas na raiz. Pulando reinstalacao."
}
