$body = @{
    email = "test@gmail.com"
    planPrice = "27.90"
    planName = "Plano Teste"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:3334/api/create-pix" -Method POST -ContentType "application/json" -Body $body
Write-Host "Status: $($response.StatusCode)"
Write-Host "Body: $($response.Content)"
