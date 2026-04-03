const https = require('https');

const data = JSON.stringify({
  client_id: 'b90bdcb5-9e04-4d0b-9eff-d23ae686f187',
  client_secret: 'b802f521-7485-4e16-909b-020e51fc7383'
});

const options = {
  hostname: 'api.syncpayments.com.br',
  port: 443,
  path: '/api/partner/v1/auth-token',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, res => {
  console.log(`statusCode: ${res.statusCode}`);
  res.on('data', d => {
    process.stdout.write(d);
  });
});

req.on('error', error => {
  console.error(error);
});

req.write(data);
req.end();
