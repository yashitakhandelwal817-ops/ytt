Param(
  [switch]$Install
)

$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Definition

function Start-Window($folder, $title, $role) {
  if (-not (Test-Path $folder)) {
    Write-Host "Warning: path not found: $folder" -ForegroundColor Yellow
    return
  }
  # Find npm executable (prefer full path to npm.cmd on Windows)
  $npmCmd = $null
  $npmInfo = Get-Command npm -ErrorAction SilentlyContinue
  if ($npmInfo) { $npmCmd = $npmInfo.Source }
  if (-not $npmCmd) {
    $npmInfo = Get-Command npm.cmd -ErrorAction SilentlyContinue
    if ($npmInfo) { $npmCmd = $npmInfo.Source }
  }
  if (-not $npmCmd) {
    # common Node.js install location fallback
    $candidate = 'C:\\Program Files\\nodejs\\npm.cmd'
    if (Test-Path $candidate) { $npmCmd = $candidate }
  }

  # find node as fallback
  $nodeCmd = $null
  $nodeInfo = Get-Command node -ErrorAction SilentlyContinue
  if ($nodeInfo) { $nodeCmd = $nodeInfo.Source }

  if (-not $npmCmd -and -not $nodeCmd) {
    Write-Host "Error: 'npm' or 'node' not found in PATH and fallback locations. Please install Node.js or add executables to PATH." -ForegroundColor Red
    return
  }

  $cmd = "Set-Location -LiteralPath '$folder';"

  if ($Install -and $npmCmd) { $cmd += "if (Test-Path 'package.json') { & '$npmCmd' install }; " }

  if ($npmCmd) {
    $cmd += "& '$npmCmd' run start"
  } else {
    # npm not available — try running via node directly
    if (-not $nodeCmd) {
      Write-Host "Error: node not found for fallback execution." -ForegroundColor Red
      return
    }

    if ($role -eq 'frontend') {
      $rsPath = Join-Path $folder 'node_modules\react-scripts\scripts\start.js'
      if (Test-Path $rsPath) {
        $cmd += "& '$nodeCmd' '$rsPath'"
      } else {
        # fallback: if package.json has 'start' script, attempt to run it via node
        $pkgPath = Join-Path $folder 'package.json'
        if (Test-Path $pkgPath) {
          $pkg = Get-Content $pkgPath -Raw | ConvertFrom-Json
          if ($pkg.scripts -and $pkg.scripts.start) {
            $start = $pkg.scripts.start
            $cmd += "& '$nodeCmd' $start"
          } else {
            Write-Host "Cannot find react-scripts start; please install frontend dependencies." -ForegroundColor Yellow
            return
          }
        } else {
          Write-Host "No package.json found in frontend folder." -ForegroundColor Yellow
          return
        }
      }
    } else {
      # backend: prefer src/server.js if present
      $serverPath = Join-Path $folder 'src\server.js'
      if (Test-Path $serverPath) {
        $cmd += "& '$nodeCmd' '$serverPath'"
      } else {
        $pkgPath = Join-Path $folder 'package.json'
        if (Test-Path $pkgPath) {
          $pkg = Get-Content $pkgPath -Raw | ConvertFrom-Json
          if ($pkg.scripts -and $pkg.scripts.start) {
            $start = $pkg.scripts.start
            # if start contains 'node <file>' try to extract file
            if ($start -match "node\s+(.*)") {
              $file = $Matches[1].Trim()
              $cmd += "& '$nodeCmd' '$file'"
            } else {
              $cmd += "& '$nodeCmd' $start"
            }
          } else {
            Write-Host "No start script found for backend; please add one to package.json" -ForegroundColor Yellow
            return
          }
        } else {
          Write-Host "No package.json found in backend folder." -ForegroundColor Yellow
          return
        }
      }
    }
  }

  Start-Process -FilePath 'powershell.exe' -ArgumentList '-NoExit','-Command',$cmd -WorkingDirectory $folder -WindowStyle Normal
  Write-Host "Launched $title -> $folder"
}

Write-Host "Starting backend and frontend from: $root"

# Start backend and frontend in separate windows
Start-Window (Join-Path $root 'backend') 'Backend' 'backend'
Start-Window (Join-Path $root 'frontend') 'Frontend' 'frontend'

Write-Host "Done. Check the new windows for output (or check the consoles for ports/URLs)."
