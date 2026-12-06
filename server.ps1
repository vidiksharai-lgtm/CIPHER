# ============================================================================
# CIPHER Full-Stack Server + Persistent JSON Database (data/cypher-db.json)
# Handles Products, Auth Sessions, Profile, Wishlist, Pickup Map Hubs & Orders
# ============================================================================
$root = "C:\Users\VIDIKSHA\.gemini\antigravity\scratch\the-worlds-most-useless-company"
$dbPath = Join-Path $root "data\cypher-db.json"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:4180/")
$listener.Start()
Write-Output "CIPHER Full-Stack Server running at http://127.0.0.1:4180/ (DB: $dbPath)"

$mimeTypes = @{
  ".html"  = "text/html; charset=utf-8"
  ".css"   = "text/css; charset=utf-8"
  ".js"    = "application/javascript; charset=utf-8"
  ".json"  = "application/json; charset=utf-8"
  ".jpg"   = "image/jpeg"
  ".jpeg"  = "image/jpeg"
  ".png"   = "image/png"
  ".svg"   = "image/svg+xml"
  ".woff"  = "font/woff"
  ".woff2" = "font/woff2"
  ".md"    = "text/markdown; charset=utf-8"
}

$TRACKING_STAGES = @("Ordered", "Confirmed", "Shipped", "Out for Delivery", "Delivered")

function Read-Db {
  $raw = [System.IO.File]::ReadAllText($dbPath, [System.Text.Encoding]::UTF8)
  return ($raw | ConvertFrom-Json)
}

function Write-Db($dbObj) {
  $json = $dbObj | ConvertTo-Json -Depth 10
  [System.IO.File]::WriteAllText($dbPath, $json, [System.Text.Encoding]::UTF8)
}

function Get-Sha256([string]$text) {
  $sha = [System.Security.Cryptography.SHA256]::Create()
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($text)
  $hash = $sha.ComputeHash($bytes)
  return ([System.BitConverter]::ToString($hash) -replace '-', '').ToLowerInvariant()
}

function New-SessionToken {
  return ([System.Guid]::NewGuid().ToString("N") + [System.Guid]::NewGuid().ToString("N"))
}

function Get-HaversineKm([double]$lat1, [double]$lng1, [double]$lat2, [double]$lng2) {
  $R = 6371.0
  $toRad = [Math]::PI / 180.0
  $dLat = ($lat2 - $lat1) * $toRad
  $dLng = ($lng2 - $lng1) * $toRad
  $a = [Math]::Sin($dLat / 2) * [Math]::Sin($dLat / 2) +
       [Math]::Cos($lat1 * $toRad) * [Math]::Cos($lat2 * $toRad) *
       [Math]::Sin($dLng / 2) * [Math]::Sin($dLng / 2)
  $c = 2.0 * [Math]::Atan2([Math]::Sqrt($a), [Math]::Sqrt(1.0 - $a))
  return [Math]::Round($R * $c, 1)
}

function Read-Body($request) {
  $sr = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
  $text = $sr.ReadToEnd()
  $sr.Close()
  if ([string]::IsNullOrWhiteSpace($text)) { return $null }
  return ($text | ConvertFrom-Json)
}

function Send-Json($response, [int]$statusCode, $payload) {
  $json = $payload | ConvertTo-Json -Depth 10
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  $response.StatusCode = $statusCode
  $response.ContentType = "application/json; charset=utf-8"
  $response.ContentLength64 = $bytes.Length
  $response.OutputStream.Write($bytes, 0, $bytes.Length)
}

function To-List($items) {
  $arr = New-Object System.Collections.ArrayList
  foreach ($x in @($items)) {
    if ($null -ne $x) { [void]$arr.Add($x) }
  }
  return ,$arr
}

function Safe-User($u) {
  return ($u | Select-Object id, name, username, email, phone, address, bio, wishlist, createdAt)
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response
    $path = $req.Url.AbsolutePath

    try {
      if ($path.StartsWith("/api/")) {
        $db = Read-Db
        if (-not ($db.PSObject.Properties.Name -contains "sessions")) {
          $db | Add-Member -NotePropertyName "sessions" -NotePropertyValue @()
        }

        # GET /api/products
        if ($req.HttpMethod -eq "GET" -and $path -eq "/api/products") {
          Send-Json $res 200 @{ ok = $true; products = (To-List $db.products) }
        }
        # GET /api/pickup-locations
        elseif ($req.HttpMethod -eq "GET" -and $path -eq "/api/pickup-locations") {
          $locs = @($db.pickupLocations)
          $q = $req.QueryString["q"]
          $latStr = $req.QueryString["lat"]
          $lngStr = $req.QueryString["lng"]
          $hasCoords = $false
          $uLat = 0.0
          $uLng = 0.0
          if ([double]::TryParse($latStr, [ref]$uLat) -and [double]::TryParse($lngStr, [ref]$uLng)) {
            $hasCoords = $true
          }
          if (-not [string]::IsNullOrWhiteSpace($q)) {
            $ql = $q.Trim().ToLowerInvariant()
            $locs = @($locs | Where-Object {
              ($_.name.ToLowerInvariant().Contains($ql)) -or
              ($_.city.ToLowerInvariant().Contains($ql)) -or
              ($_.address.ToLowerInvariant().Contains($ql))
            })
          }
          $enriched = foreach ($loc in $locs) {
            $dist = if ($hasCoords) { Get-HaversineKm $uLat $uLng ([double]$loc.lat) ([double]$loc.lng) } else { $null }
            [PSCustomObject]@{
              id           = $loc.id
              name         = $loc.name
              city         = $loc.city
              address      = $loc.address
              lat          = [double]$loc.lat
              lng          = [double]$loc.lng
              hours        = $loc.hours
              lockerCode   = $loc.lockerCode
              stockNote    = $loc.stockNote
              distanceKm   = $dist
            }
          }
          if ($hasCoords) {
            $enriched = $enriched | Sort-Object distanceKm
          }
          Send-Json $res 200 @{ ok = $true; locations = (To-List $enriched) }
        }
        # POST /api/reviews
        elseif ($req.HttpMethod -eq "POST" -and $path -eq "/api/reviews") {
          $body = Read-Body $req
          $prod = $db.products | Where-Object { $_.id -eq $body.productId } | Select-Object -First 1
          if ($null -eq $prod) {
            Send-Json $res 404 @{ ok = $false; error = "Product not found" }
          } elseif ([string]::IsNullOrWhiteSpace($body.author) -or [string]::IsNullOrWhiteSpace($body.comment)) {
            Send-Json $res 400 @{ ok = $false; error = "Author and review comment are required." }
          } else {
            $newRev = [PSCustomObject]@{
              author  = ([string]$body.author).Trim()
              rating  = [int]$body.rating
              comment = ([string]$body.comment).Trim()
              date    = (Get-Date).ToString("dd MMM yyyy")
            }
            $revList = @($newRev) + @($prod.reviews)
            $prod.reviews = $revList
            $prod.reviewsCount = [int]$prod.reviewsCount + 1
            Write-Db $db
            Send-Json $res 201 @{ ok = $true; product = $prod }
          }
        }
        # POST /api/auth/signup
        elseif ($req.HttpMethod -eq "POST" -and $path -eq "/api/auth/signup") {
          $body = Read-Body $req
          $name = ([string]$body.name).Trim()
          $uname = ([string]$body.username).Trim().ToLowerInvariant()
          $email = ([string]$body.email).Trim().ToLowerInvariant()
          $pass = [string]$body.password
          if ($name.Length -lt 2) {
            Send-Json $res 400 @{ ok = $false; error = "Full name must be at least 2 characters." }
          } elseif ($email -notmatch '^[^@\s]+@[^@\s]+\.[^@\s]+$') {
            Send-Json $res 400 @{ ok = $false; error = "Please enter a valid email address." }
          } elseif ($pass.Length -lt 6) {
            Send-Json $res 400 @{ ok = $false; error = "Password must be at least 6 characters." }
          } elseif ($db.users | Where-Object { $_.username -eq $uname }) {
            Send-Json $res 409 @{ ok = $false; error = "Username @$uname is already taken." }
          } elseif ($db.users | Where-Object { $_.email -eq $email }) {
            Send-Json $res 409 @{ ok = $false; error = "Email is already registered." }
          } else {
            $salt = [System.Guid]::NewGuid().ToString("N").Substring(0, 16)
            $hash = Get-Sha256 ("${salt}:$pass")
            $newUser = [PSCustomObject]@{
              id           = "usr_" + [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
              name         = $name
              username     = $uname
              email        = $email
              phone        = [string]$body.phone
              address      = [string]$body.address
              bio          = "Making Uselessness Useful."
              salt         = $salt
              passwordHash = $hash
              wishlist     = @()
              createdAt    = (Get-Date).ToString("dd MMM yyyy")
            }
            $token = New-SessionToken
            $sess = [PSCustomObject]@{ token = $token; userId = $newUser.id; username = $uname; createdAt = (Get-Date).ToString("o") }
            $db.users = @($db.users) + @($newUser)
            $db.sessions = @($db.sessions) + @($sess)
            Write-Db $db
            Send-Json $res 201 @{ ok = $true; user = (Safe-User $newUser); token = $token }
          }
        }
        # POST /api/auth/login
        elseif ($req.HttpMethod -eq "POST" -and $path -eq "/api/auth/login") {
          $body = Read-Body $req
          $ident = ([string]$body.identifier).Trim().ToLowerInvariant()
          $pass = [string]$body.password
          if ([string]::IsNullOrWhiteSpace($ident) -or [string]::IsNullOrWhiteSpace($pass)) {
            Send-Json $res 400 @{ ok = $false; error = "Email/username and password are required." }
          } else {
            $user = $db.users | Where-Object { $_.username -eq $ident -or $_.email -eq $ident } | Select-Object -First 1
            if ($null -eq $user) {
              Send-Json $res 401 @{ ok = $false; error = "Account not found. Please sign up first." }
            } else {
              $hash = Get-Sha256 ("$($user.salt):$pass")
              if ($hash -ne $user.passwordHash) {
                Send-Json $res 401 @{ ok = $false; error = "Incorrect password." }
              } else {
                $token = New-SessionToken
                $sess = [PSCustomObject]@{ token = $token; userId = $user.id; username = $user.username; createdAt = (Get-Date).ToString("o") }
                $db.sessions = @($db.sessions | Where-Object { $_.username -ne $user.username }) + @($sess)
                Write-Db $db
                Send-Json $res 200 @{ ok = $true; user = (Safe-User $user); token = $token }
              }
            }
          }
        }
        # POST /api/auth/logout
        elseif ($req.HttpMethod -eq "POST" -and $path -eq "/api/auth/logout") {
          $body = Read-Body $req
          $tok = if ($body) { [string]$body.token } else { "" }
          if (-not [string]::IsNullOrWhiteSpace($tok)) {
            $db.sessions = To-List @($db.sessions | Where-Object { $_.token -ne $tok })
            Write-Db $db
          }
          Send-Json $res 200 @{ ok = $true }
        }
        # PUT /api/profile
        elseif ($req.HttpMethod -eq "PUT" -and $path -eq "/api/profile") {
          $body = Read-Body $req
          $user = $db.users | Where-Object { $_.username -eq $body.username -or $_.id -eq $body.userId } | Select-Object -First 1
          if ($null -eq $user) {
            Send-Json $res 404 @{ ok = $false; error = "User not found" }
          } elseif ([string]::IsNullOrWhiteSpace($body.name) -or ([string]$body.email -notmatch '^[^@\s]+@[^@\s]+\.[^@\s]+$')) {
            Send-Json $res 400 @{ ok = $false; error = "Valid full name and email are required." }
          } else {
            $user.name = ([string]$body.name).Trim()
            $user.email = ([string]$body.email).Trim().ToLowerInvariant()
            $user.phone = [string]$body.phone
            $user.address = [string]$body.address
            $user.bio = [string]$body.bio
            if (-not [string]::IsNullOrWhiteSpace($body.newPassword)) {
              if (([string]$body.newPassword).Length -lt 6) {
                Send-Json $res 400 @{ ok = $false; error = "New password must be at least 6 characters." }
                $res.OutputStream.Close()
                continue
              }
              $curHash = Get-Sha256 ("$($user.salt):$($body.currentPassword)")
              if ($curHash -ne $user.passwordHash) {
                Send-Json $res 400 @{ ok = $false; error = "Current password is incorrect." }
                $res.OutputStream.Close()
                continue
              }
              $newSalt = [System.Guid]::NewGuid().ToString("N").Substring(0, 16)
              $user.salt = $newSalt
              $user.passwordHash = Get-Sha256 ("${newSalt}:$($body.newPassword)")
            }
            Write-Db $db
            Send-Json $res 200 @{ ok = $true; user = (Safe-User $user) }
          }
        }
        # POST /api/wishlist
        elseif ($req.HttpMethod -eq "POST" -and $path -eq "/api/wishlist") {
          $body = Read-Body $req
          $user = $db.users | Where-Object { $_.username -eq $body.username } | Select-Object -First 1
          if ($null -eq $user) {
            Send-Json $res 404 @{ ok = $false; error = "User not found" }
          } else {
            $list = @($user.wishlist)
            if ($list -contains $body.productId) {
              $list = @($list | Where-Object { $_ -ne $body.productId })
            } else {
              $list = @($list) + @([string]$body.productId)
            }
            $user.wishlist = (To-List $list)
            Write-Db $db
            Send-Json $res 200 @{ ok = $true; wishlist = (To-List $list) }
          }
        }
        # GET /api/orders
        elseif ($req.HttpMethod -eq "GET" -and $path -eq "/api/orders") {
          $uname = $req.QueryString["username"]
          $orders = if ([string]::IsNullOrWhiteSpace($uname)) { @($db.orders) } else { @($db.orders | Where-Object { $_.username -eq $uname }) }
          Send-Json $res 200 @{ ok = $true; orders = (To-List $orders) }
        }
        # POST /api/orders
        elseif ($req.HttpMethod -eq "POST" -and $path -eq "/api/orders") {
          $body = Read-Body $req
          if ([string]::IsNullOrWhiteSpace($body.customerName) -or [string]::IsNullOrWhiteSpace($body.phone) -or @($body.items).Count -eq 0) {
            Send-Json $res 400 @{ ok = $false; error = "Customer name, valid mobile number, and at least 1 cart item are required." }
          } else {
            $orderId = "CIPHER-" + (Get-Random -Minimum 1000 -Maximum 9999)
            $delivMode = if ([string]::IsNullOrWhiteSpace($body.deliveryMode)) { "Home Delivery" } else { [string]$body.deliveryMode }
            $newOrder = [PSCustomObject]@{
              id             = $orderId
              orderId        = $orderId
              username       = [string]$body.username
              customerName   = ([string]$body.customerName).Trim()
              phone          = ([string]$body.phone).Trim()
              address        = ([string]$body.address).Trim()
              deliveryMode   = $delivMode
              pickupLocation = $body.pickupLocation
              paymentMethod  = [string]$body.paymentMethod
              items          = @($body.items)
              subtotal       = [int]$body.subtotal
              discount       = [int]$body.discount
              total          = [int]$body.total
              status         = "Ordered"
              createdAt      = (Get-Date).ToString("dd MMM yyyy")
            }
            $db.orders = @($newOrder) + @($db.orders)
            Write-Db $db
            Send-Json $res 201 @{ ok = $true; order = $newOrder }
          }
        }
        # POST /api/orders/advance
        elseif ($req.HttpMethod -eq "POST" -and $path -eq "/api/orders/advance") {
          $body = Read-Body $req
          $ord = $db.orders | Where-Object { $_.orderId -eq $body.orderId -or $_.id -eq $body.orderId } | Select-Object -First 1
          if ($null -eq $ord) {
            Send-Json $res 404 @{ ok = $false; error = "Order not found" }
          } else {
            $idx = [Array]::IndexOf($TRACKING_STAGES, $ord.status)
            if ($idx -lt ($TRACKING_STAGES.Length - 1)) {
              $ord.status = $TRACKING_STAGES[$idx + 1]
              Write-Db $db
            }
            Send-Json $res 200 @{ ok = $true; order = $ord }
          }
        }
        else {
          Send-Json $res 404 @{ ok = $false; error = "Endpoint not found" }
        }
      }
      else {
        # Static File Serving
        $reqPath = $path.TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = "index.html" }
        $relPath = $reqPath -replace '/', '\'
        $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $relPath))

        if ($fullPath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path $fullPath -PathType Leaf)) {
          $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
          $res.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
          $bytes = [System.IO.File]::ReadAllBytes($fullPath)
          $res.ContentLength64 = $bytes.Length
          $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
          $res.StatusCode = 404
          $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
          $res.OutputStream.Write($msg, 0, $msg.Length)
        }
      }
    } catch {
      Send-Json $res 500 @{ ok = $false; error = $_.Exception.Message }
    }
    $res.OutputStream.Close()
  }
} finally {
  $listener.Stop()
}
