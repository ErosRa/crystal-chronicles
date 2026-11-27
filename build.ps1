# Junta src/ en un único HTML autónomo (imágenes incluidas) en dist/.
# Uso:  powershell -ExecutionPolicy Bypass -File build.ps1
$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$src  = Join-Path $root "src"
$dist = Join-Path $root "dist"
$utf8 = New-Object System.Text.UTF8Encoding($false)
function Read-Src([string]$name) { return [IO.File]::ReadAllText((Join-Path $src $name), $utf8) }

$html    = Read-Src "index.html"
$css     = Read-Src "style.css"
$sprites = Read-Src "sprites.js"
$game    = Read-Src "game.js"

# Quita el ?v=N (versión para saltarse la caché del navegador) antes de incrustar.
$html = [regex]::Replace($html, '(style\.css|sprites\.js|game\.js)\?v=[0-9A-Za-z.]+', '$1')

$tags = @{
  '<link rel="stylesheet" href="style.css">' = "<style>`n$css</style>"
  '<script src="sprites.js"></script>'       = "<script>`n$sprites</script>"
  '<script src="game.js"></script>'          = "<script>`n$game</script>"
}
foreach ($t in $tags.Keys) {
  if (-not $html.Contains($t)) { throw "No encuentro en index.html: $t" }
  $html = $html.Replace($t, $tags[$t])
}

$mime = @{ png = "image/png"; jpg = "image/jpeg"; jpeg = "image/jpeg"; webp = "image/webp"; gif = "image/gif" }
$cache = @{}
$html = [regex]::Replace($html, 'assets/img/[A-Za-z0-9_\-]+\.(png|jpg|jpeg|webp|gif)', [System.Text.RegularExpressions.MatchEvaluator]{
  param($m)
  $rel = $m.Value
  if (-not $cache.ContainsKey($rel)) {
    $file = Join-Path $src ($rel -replace '/', '\')
    if (-not (Test-Path $file)) { throw "Falta la imagen: $rel" }
    $cache[$rel] = "data:" + $mime[$m.Groups[1].Value] + ";base64," + [Convert]::ToBase64String([IO.File]::ReadAllBytes($file))
  }
  return $cache[$rel]
})

New-Item -ItemType Directory -Force $dist | Out-Null
$out = Join-Path $dist "Crystal_Chronicles_Idle.html"
[IO.File]::WriteAllText($out, $html, $utf8)
"Generado: dist\Crystal_Chronicles_Idle.html ({0:N0} KB, {1} imágenes)" -f ((Get-Item $out).Length / 1KB), $cache.Count

# Versión para el artefacto de claude.ai (móvil): claude.ai pone su propio <html>/<head>/<body>.
$art = $html
foreach ($t in @('<!DOCTYPE html>', '<html lang="es">', '<head>', '<meta charset="utf-8">',
                 '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
                 '</head>', '<body>', '</body>', '</html>')) {
  $art = $art.Replace($t + "`n", "").Replace($t, "")
}
$artOut = Join-Path $dist "artifact.html"
[IO.File]::WriteAllText($artOut, $art, $utf8)
"Generado: dist\artifact.html (para publicar en claude.ai)"
