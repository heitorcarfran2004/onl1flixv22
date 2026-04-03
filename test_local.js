const http = require('http');

const data = JSON.stringify({
  email: 'test@gmail.com',
  planPrice: 27.90,
  planName: 'Plano Teste'
});

const req = http.request({
  hostname: 'localhost',
  port: 3334,
  path: '/api/create-pix',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
}, res => {
  console.log(`statusCode: ${res.statusCode}`);
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => console.log(body));
});

req.on('error', error => console.error('Error:', error.message));
req.write(data);
req.end();
