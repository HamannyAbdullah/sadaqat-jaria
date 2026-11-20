Add-Type -AssemblyName System.Drawing

function Resize-Image($srcPath, $destPath, $targetW, $targetH) {
    $srcImg = [System.Drawing.Image]::FromFile($srcPath)
    $bmp = New-Object System.Drawing.Bitmap($targetW, $targetH)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::FromArgb(10, 17, 40)) # Midnight Navy #0a1128
    
    # Calculate aspect-fit with safe zone for maskable icon
    $ratioX = [double]$targetW / [double]$srcImg.Width
    $ratioY = [double]$targetH / [double]$srcImg.Height
    $ratio = [Math]::Min($ratioX, $ratioY) * 0.82
    $newW = [int]($srcImg.Width * $ratio)
    $newH = [int]($srcImg.Height * $ratio)
    $posX = [int](($targetW - $newW) / 2)
    $posY = [int](($targetH - $newH) / 2)
    
    $g.DrawImage($srcImg, $posX, $posY, $newW, $newH)
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
    $srcImg.Dispose()
    Write-Host "Created $destPath ($targetW x $targetH)"
}

Resize-Image 'E:\Sadaqat\public\images\official-logo.png' 'E:\Sadaqat\public\icons\icon-192.png' 192 192
Resize-Image 'E:\Sadaqat\public\images\official-logo.png' 'E:\Sadaqat\public\icons\icon-512.png' 512 512
Resize-Image 'E:\Sadaqat\public\images\official-logo.png' 'E:\Sadaqat\public\icons\apple-touch-icon.png' 180 180
