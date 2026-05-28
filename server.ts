import express from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';

// Routes imports
import authRouter from './server/auth';
import productsRouter from './server/products';
import chatRouter from './server/chat';

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 5000;
 

  // Standard Middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());

  // Log server requests in console
  app.use((req, res, next) => {
    console.log(`[HTTP Server] ${req.method} ${req.url}`);
    next();
  });

  // REST API Routes
  app.use('/api/auth', authRouter);
  app.use('/api/products', productsRouter);
  app.use('/api/chat', chatRouter);

  // Health route
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime(), time: new Date().toISOString() });
  });

  // Vite development vs production server integration
  if (process.env.NODE_ENV !== 'production') {
    console.log('[SaaS Backend] Setting up Vite middleware mode for active development...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('[SaaS Backend] Initializing production files distribution...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 [Ankur Store] Full Stack SaaS running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[SaaS Startup] Severe error while starting backend services:', err);
});
