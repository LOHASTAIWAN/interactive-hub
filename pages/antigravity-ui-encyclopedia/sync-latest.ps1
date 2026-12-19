<#
.SYNOPSIS
  一鍵將官方 Antigravity 最新版本號同步至擬真介面互動百科（encyclopedia-data.json / .js）。
#>
param(
  [switch]$AutoPush
)

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$jsonPath  = Join-Path $scriptDir 'data\encyclopedia-data.json'
$jsPath    = Join-Path $scriptDir 'data\encyclopedia-data.js'

Write-Host "🔄 正在抓取 antigravity.google 官方最新 API..." -ForegroundColor Cyan
$releases = Invoke-RestMethod -Uri 'https://antigravity.google/api/releases.json' -UseBasicParsing
$learning = Invoke-RestMethod -Uri 'https://antigravity.google/api/learning-index.json' -UseBasicParsing

$data = Get-Content -Raw -Encoding UTF8 $jsonPath | ConvertFrom-Json
$today = Get-Date -Format 'yyyy-MM-dd'

$data.meta.lastSyncedAt = $today
$data.meta.releasesContentHash = $releases.contentHash
$data.meta.officialDocsCount = $learning.docs.Count
if ($releases.latest.hub.version) { $data.meta.appVersion = "$($releases.latest.hub.version)" }
if ($releases.latest.cli.version) { $data.meta.cliVersion = "$($releases.latest.cli.version)" }
if ($releases.latest.ide.version) { $data.meta.ideVersion = "$($releases.latest.ide.version)" }
if ($releases.latest.models.version) {
  $mVer = (($releases.latest.models.version -split '-') | ForEach-Object { if ($_.Length -gt 0) { $_.Substring(0,1).ToUpper() + $_.Substring(1) } }) -join ' '
  $data.meta.latestModel = $mVer
}

$jsonText = $data | ConvertTo-Json -Depth 12
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($jsonPath, $jsonText, $utf8NoBom)
[System.IO.File]::WriteAllText($jsPath, "window.AGY_ENCYCLOPEDIA = $jsonText;`n", $utf8NoBom)

Write-Host "✅ 已同步至 App v$($data.meta.appVersion) | CLI v$($data.meta.cliVersion) | IDE v$($data.meta.ideVersion) | 模型 $($data.meta.latestModel) ($today)" -ForegroundColor Green

if ($AutoPush) {
  $repoRoot = Resolve-Path (Join-Path $scriptDir '..\..')
  Push-Location $repoRoot
  try {
    git add pages/antigravity-ui-encyclopedia/data/encyclopedia-data.json pages/antigravity-ui-encyclopedia/data/encyclopedia-data.js
    if (git status --porcelain) {
      git commit -m "chore(ui-encyclopedia): sync official Antigravity releases ($today)"
      git push
      Write-Host "🌐 已自動推送至 GitHub Pages！" -ForegroundColor Green
    }
  } finally {
    Pop-Location
  }
}
