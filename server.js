const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Pasta estática principal
app.use(express.static(path.join(__dirname)));

// Rotas amigáveis para os dois index possíveis
app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota alternativa para a versão shadcn
app.get('/shadcn', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index-shadcn.html'));
});

// Cache leve para assets estáticos
app.use('/assets', express.static(path.join(__dirname, 'assets'), {
  maxAge: '7d',
}));

// Dados JSON
app.use('/data', express.static(path.join(__dirname, 'data'), {
  maxAge: '1h',
}));

// Healthcheck para Railway
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Servidor iniciado na porta ${port}`);
});


