const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// ── Health check (pour les probes Kubernetes) ──────────────────
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// ── Proxy → auth-service ───────────────────────────────────────
app.use('/auth', createProxyMiddleware({
  target: 'http://auth-service:8081',
  changeOrigin: true,
  pathRewrite: { '^/auth': '' }
}));

// ── Proxy → profile-service ────────────────────────────────────
app.use('/profile', createProxyMiddleware({
  target: 'http://profile-service:8082',
  changeOrigin: true
}));

app.listen(8080, () => console.log('Gateway running on port 8080'));
