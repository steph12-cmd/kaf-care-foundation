# pack.ps1
# Builds the KAF site and makes kaf-site.zip, ready to upload to cPanel.
# Run it with:  powershell -ExecutionPolicy Bypass -File .\pack.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

# 1. Warn if .env.local does not have the LIVE Paystack key.
#    The public key is baked into the site when it is built.
$envFile = ".env.local"
if (Test-Path $envFile) {
  $key = Select-String -Path $envFile -Pattern "^NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=(.*)$"
  if ($key -and -not $key.Matches[0].Groups[1].Value.StartsWith("pk_live")) {
    Write-Host "WARNING: the Paystack key in .env.local is not a live key (pk_live_...)." -ForegroundColor Yellow
  }
} else {
  Write-Host "WARNING: .env.local not found. The site will build without your keys." -ForegroundColor Yellow
}

# 2. Create server.js if it is missing (cPanel runs this file to start the site).
if (-not (Test-Path "server.js")) {
  $serverCode = @'
// Starts the Next.js site. cPanel's Node.js app runs this file.
const { createServer } = require("http");
const next = require("next");

const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(process.env.PORT || 3000);
});
'@
  Set-Content -Path "server.js" -Value $serverCode
  Write-Host "Created server.js"
}

# 3. Build the site.
Write-Host "Building the site..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "The build failed. Fix the error above, then run this again." }

# 4. Make the zip.
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = (Get-Location).Path
$zipPath = Join-Path $root "kaf-site.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath }

# Things we do NOT put in the zip.
$skip = @("node_modules\*", ".git\*", ".next\cache\*", "image-backups\*", ".env.local", "kaf-site.zip", "pack.ps1")

$zip = [System.IO.Compression.ZipFile]::Open($zipPath, "Create")
Get-ChildItem -Path $root -Recurse -Force -File | ForEach-Object {
  $relative = $_.FullName.Substring($root.Length + 1)
  $skipIt = $false
  foreach ($pattern in $skip) { if ($relative -like $pattern) { $skipIt = $true } }
  if (-not $skipIt) {
    # Use forward slashes so the zip opens correctly on the cPanel (Linux) server.
    $entryName = $relative.Replace("\", "/")
    [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $entryName, "Optimal")
  }
}
$zip.Dispose()

$sizeMB = [math]::Round((Get-Item $zipPath).Length / 1MB, 1)
Write-Host "Done. kaf-site.zip is ready ($sizeMB MB). Upload it to cPanel and extract it." -ForegroundColor Green