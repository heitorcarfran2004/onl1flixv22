const https = require('https');

const data = JSON.stringify({
  amount: 27.90,
  description: 'Plano Teste',
  webhook_url: 'https://onlyflix-syncv5.vercel.app/api/webhook',
  client: {
    name: 'Cliente Visitante',
    cpf: '12345678900',
    email: 'test@gmail.com',
    phone: '11999999999'
  }
});

const options = {
  hostname: 'api.syncpayments.com.br',
  port: 443,
  path: '/api/partner/v1/cash-in',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
    'Authorization': 'Bearer 41047373|qRA4Fe8ml1yMJkGMz53dilelWOgLwtw7lEMIY9sJ2f90a0c6'
  }
};

const req = https.request(options, res => {
  console.log(`statusCode: ${res.statusCode}`);
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => console.log(body));
});

req.on('error', error => console.error(error));
req.write(data);
req.end();
