const http = require('http');
const app = require('./src/app');

const server = app.listen(0, () => {
  const port = server.address().port;

  http.get({ host: '127.0.0.1', port, path: '/api/docs/' }, (res) => {
    const { statusCode } = res;
    let body = '';

    res.on('data', (chunk) => {
      body += chunk;
    });

    res.on('end', () => {
      console.log(`status=${statusCode}`);
      if (statusCode !== 200) {
        server.close(() => process.exit(1));
        return;
      }

      if (!body.includes('Swagger UI')) {
        server.close(() => process.exit(1));
        return;
      }

      server.close(() => process.exit(0));
    });
  }).on('error', (error) => {
    console.error(error);
    server.close(() => process.exit(1));
  });
});
