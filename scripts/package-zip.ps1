param(
  [string]$OutputZip = "DIW-T1-07.zip"
)

$ErrorActionPreference = "Stop"
$root = (Get-Location).Path
$dest = Join-Path $root $OutputZip

if (Test-Path $dest) {
  Remove-Item $dest -Force
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$excludedTopDirs = @("node_modules", ".angular", "dist", ".ref_angular")
$excludedFiles = @("PROMPT_EJECUCION.md", "MANUAL_PROYECTO.md")

$zip = [System.IO.Compression.ZipFile]::Open($dest, [System.IO.Compression.ZipArchiveMode]::Create)

try {
  Get-ChildItem -Path $root -Recurse -Force -File | ForEach-Object {
    $rel = $_.FullName.Substring($root.Length + 1)
    $firstSegment = ($rel -split "[\\/]")[0]

    if ($excludedTopDirs -contains $firstSegment) { return }
    if ($excludedFiles -contains $rel) { return }
    if ($_.Extension -eq ".zip" -and $_.DirectoryName -eq $root) { return }

    $entryName = $rel -replace "\\", "/"
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip,
      $_.FullName,
      $entryName,
      [System.IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
}
finally {
  $zip.Dispose()
}

Write-Host "Paquete generado correctamente: $OutputZip"
