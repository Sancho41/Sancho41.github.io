# Recebe o token publico do PostHog sem exibi-lo. Grava em .env (ignorado pelo git)
# e na variavel PUBLIC_POSTHOG_KEY do repositorio, usada pelo build no GitHub Actions.
$ErrorActionPreference = 'Stop'
$raiz = Split-Path $PSScriptRoot -Parent
$seguro = Read-Host 'Cole o Project token (phc_...)' -AsSecureString
$token = (New-Object System.Net.NetworkCredential('', $seguro)).Password.Trim()
if ($token -notmatch '^phc_[A-Za-z0-9_]{20,}$') {
  Write-Host 'Token invalido: precisa comecar com phc_. A chave pessoal (phx_) e secreta e nao serve. Nada foi gravado.' -ForegroundColor Red
  exit 1
}
$arquivo = Join-Path $raiz '.env'
$linhas = @()
if (Test-Path $arquivo) { $linhas = @([IO.File]::ReadAllLines($arquivo) | Where-Object { $_ -notmatch '^PUBLIC_POSTHOG_KEY=' }) }
$linhas += "PUBLIC_POSTHOG_KEY=$token"
[IO.File]::WriteAllLines($arquivo, [string[]]$linhas)
Write-Host 'Gravado em .env.'
$ErrorActionPreference = 'Continue'
& gh variable set PUBLIC_POSTHOG_KEY --repo Sancho41/Sancho41.github.io --body $token
if ($LASTEXITCODE -eq 0) { Write-Host 'Variavel criada no GitHub. Pronto.' } else { Write-Host 'Nao consegui gravar no GitHub; o .env esta pronto.' -ForegroundColor Yellow }
Set-Clipboard -Value ' '
Write-Host 'Area de transferencia limpa.'
