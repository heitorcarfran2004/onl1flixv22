$body = @{
    client_id = "b90bdcb5-9e04-4d0b-9eff-d23ae686f187"
    client_secret = "b802f521-7485-4e16-909b-020e51fc7383"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "https://api.syncpayments.com.br/api/partner/v1/auth-token" -Method POST -ContentType "application/json" -Body $body -TimeoutSec 10
    Write-Host "Status: $($response.StatusCode)"
    Write-Host "Body: $($response.Content)"
} catch {
    Write-Host "Error: $_"
    Write-Host "Status Code: $($_.Exception.Response.StatusCode.value__)"
    try {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        Write-Host "Response Body: $($reader.ReadToEnd())"
    } catch {}
}
