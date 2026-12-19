<#
.SYNOPSIS
  一鍵同步 Google Antigravity 官方最新版本號、更新亮點與文件總數至本互動教學網站。
.DESCRIPTION
  從官方機器可讀 API（https://antigravity.google/api/releases.json 與 learning-index.json）
  拉取最新資料，僅更新 data/guide-data.json 中的版本快照與發布亮點（保留所有繁中教學內容），
  並自動同步產出離線相容檔 data/guide-data.js。
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\sync-latest.ps1
  powershell -ExecutionPolicy Bypass -File .\sync-latest.ps1 -AutoPush
#>
param(
  [switch]$AutoPush
)

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$jsonPath  = Join-Path $scriptDir 'data\guide-data.json'
$jsPath    = Join-Path $scriptDir 'data\guide-data.js'

Write-Host "🔄 正在從 antigravity.google 拉取官方最新 API..." -ForegroundColor Cyan
$releases = Invoke-RestMethod -Uri 'https://antigravity.google/api/releases.json' -UseBasicParsing
$learning = Invoke-RestMethod -Uri 'https://antigravity.google/api/learning-index.json' -UseBasicParsing

$guide = Get-Content -Raw -Encoding UTF8 $jsonPath | ConvertFrom-Json
$oldHash = $guide.meta.releasesContentHash
$newHash = $releases.contentHash
$today   = Get-Date -Format 'yyyy-MM-dd'

$guide.meta.lastSyncedAt        = $today
$guide.meta.releasesContentHash = $newHash
$guide.meta.officialDocsCount   = $learning.docs.Count

# 更新各產品最新版本号與日期
$productMap = @{
  'hub'    = $releases.latest.hub
  'models' = $releases.latest.models
  'cli'    = $releases.latest.cli
  'ide'    = $releases.latest.ide
  'vscode' = $releases.latest.vscode
}

foreach ($item in $guide.latestReleases) {
  $src = $productMap[$item.id]
  if ($null -ne $src) {
    $newVer = if ($item.id -eq 'vscode') {
      "VS Code $($src.version)"
    } elseif ($item.id -eq 'models') {
      ((($src.version -split '-') | ForEach-Object { if ($_.Length -gt 0) { $_.Substring(0,1).ToUpper() + $_.Substring(1) } }) -join ' ')
    } else {
      "$($src.version)"
    }
    if ($item.version -ne $newVer) {
      Write-Host "✨ 偵測到新版 [$($item.name)]：$($item.version) -> $newVer ($($src.date))" -ForegroundColor Green
      $item.version = $newVer
      $item.date    = $src.date
      if ($src.url) { $item.url = "https://antigravity.google$($src.url)" }
      if ($src.highlights -and $src.highlights.Count -gt 0) {
        $item.highlights = @($src.highlights | Select-Object -First 5)
      }
    }
  }
}

$jsonText = $guide | ConvertTo-Json -Depth 12
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($jsonPath, $jsonText, $utf8NoBom)
[System.IO.File]::WriteAllText($jsPath, "window.AGY_GUIDE_DATA = $jsonText;`n", $utf8NoBom)

if ($oldHash -eq $newHash) {
  Write-Host "✅ 已完成檢查：官方版本雜湊未變動（已刷新檢查日期為 $today，官方文件共 $($learning.docs.Count) 篇）。" -ForegroundColor Yellow
} else {
  Write-Host "🚀 已更新至最新官方版本快照！（Hash: $newHash）" -ForegroundColor Green
}

if ($AutoPush) {
  $repoRoot = Resolve-Path (Join-Path $scriptDir '..\..')
  Push-Location $repoRoot
  try {
    git add pages/antigravity-guide/data/guide-data.json pages/antigravity-guide/data/guide-data.js
    $status = git status --porcelain
    if ($status) {
      git commit -m "chore(antigravity-guide): sync official releases ($today)"
      git push
      Write-Host "🌐 已自動推送至 GitHub Pages！" -ForegroundColor Green
    } else {
      Write-Host "ℹ️ 無檔案變更，略過推送。" -ForegroundColor Gray
    }
  } finally {
    Pop-Location
  }
}
