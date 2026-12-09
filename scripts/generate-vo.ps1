<#
.SYNOPSIS
  Generate voice-over audio (vo-scene-0..6.wav) and WebVTT/JSON captions
  from VoiceStudio local backend (http://localhost:3900).
#>
param(
  [string]$BaseUrl = "http://localhost:3900",
  [string]$Voice = "alloy",
  [string]$Model = "tts-1",
  [switch]$GenerateCaptions
)

$ErrorActionPreference = "Stop"
$audioDir = Join-Path $PSScriptRoot "..\video\public\assets\audio"
$captionsDir = Join-Path $PSScriptRoot "..\video\public\assets\captions"
New-Item -ItemType Directory -Path $audioDir, $captionsDir -Force | Out-Null

# 1. Check VoiceStudio backend health
try {
  $health = Invoke-RestMethod -Uri "$BaseUrl/health" -TimeoutSec 4
  Write-Host "VoiceStudio health OK: $($health | ConvertTo-Json -Compress)"
} catch {
  Write-Error "VoiceStudio backend tidak aktif di $BaseUrl. Buka aplikasi VoiceStudio terlebih dahulu."
  exit 1
}

# 2. Discover available voices
try {
  $voices = Invoke-RestMethod -Uri "$BaseUrl/v1/audio/voices" -TimeoutSec 5
  Write-Host "Voices ditemukan: $($voices | ConvertTo-Json -Depth 2 -Compress)"
} catch {
  Write-Warning "Gagal membaca /v1/audio/voices, memakai voice='$Voice'."
}

$scenes = @(
  @{ file = "vo-scene-0.wav"; text = "Dua puluh tujuh tahun transformasi teknologi informasi — mengiringi langkah Perumda Air Minum Tirta Sukapura menuju layanan air bersih berbasis data." },
  @{ file = "vo-scene-1.wav"; text = "Dimulai dari era komputer desktop dan sistem berbasis DOS pada tahun 1999 hingga 2004 — aplikasi keuangan, billing awal, dan pencatatan aset tetap menjadi fondasi digitalisasi perusahaan." },
  @{ file = "vo-scene-2.wav"; text = "Memasuki tahun 2011 dan 2012, transaksi mulai terhubung secara daring melalui sistem pembayaran online dan lahirnya cikal bakal SIMPADU." },
  @{ file = "vo-scene-3.wav"; text = "Sejak 2015 hingga 2021, layanan bertransformasi ke platform web dan mobile — mulai dari CATER Apps baca meter, absensi kepegawaian, inventori, pengaduan online, hingga Simpay di lapangan." },
  @{ file = "vo-scene-4.wav"; text = "Pada 2023 hingga 2025, fokus diarahkan pada perapihan database, integrasi sistem billing, serta pengembangan awal pemetaan jaringan berbasis GIS." },
  @{ file = "vo-scene-5.wav"; text = "Tahun 2026 menandai era pemantauan real-time — data logger IoT untuk tekanan dan aliran air, infrastruktur hybrid, serta integrasi Command Center empat layar." },
  @{ file = "vo-scene-6.wav"; text = "Melangkah ke Master Plan IT 2027 hingga 2030 — Perumda Air Minum Tirta Sukapura siap mewujudkan Smart Water Utility untuk pelayanan prima." }
)

foreach ($s in $scenes) {
  $outPath = Join-Path $audioDir $s.file
  $body = @{
    model = $Model
    voice = $Voice
    input = $s.text
    response_format = "wav"
  } | ConvertTo-Json -Compress

  Write-Host "Generating $($s.file)..."
  Invoke-WebRequest -Uri "$BaseUrl/v1/audio/speech" -Method Post -ContentType "application/json; charset=utf-8" -Body ([System.Text.Encoding]::UTF8.GetBytes($body)) -OutFile $outPath
  $len = (Get-Item $outPath).Length
  if ($len -lt 1000) {
    Write-Warning "Output $($s.file) terlalu kecil ($len bytes) — cek isi file apakah berisi pesan error."
  } else {
    Write-Host "  OK: $outPath ($len bytes)"
  }

  if ($GenerateCaptions) {
    $capPath = Join-Path $captionsDir ($s.file -replace '\.wav$', '.vtt')
    curl.exe --fail-with-body --show-error "$BaseUrl/v1/audio/transcriptions" -F "file=@$outPath" -F "model=whisper-1" -F "response_format=vtt" --output $capPath
    Write-Host "  Caption: $capPath"
  }
}

Write-Host "`nSelesai! Untuk mengaktifkan audio di Remotion, ubah defaultProps.enableVoiceOver menjadi true di video/src/Root.tsx."
