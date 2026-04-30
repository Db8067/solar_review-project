import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Force proper MIME types for Windows machines with missing registry keys
const enforceMimeTypesPlugin = () => {
  return {
    name: 'enforce-mime-types-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url.includes('.js')) {
          res.setHeader('Content-Type', 'application/javascript');
        } else if (req.url.includes('.jsx')) {
          res.setHeader('Content-Type', 'application/javascript');
        } else if (req.url.includes('.ts')) {
          res.setHeader('Content-Type', 'application/javascript');
        } else if (req.url.includes('.tsx')) {
          res.setHeader('Content-Type', 'application/javascript');
        } else if (req.url.includes('.css')) {
          res.setHeader('Content-Type', 'text/css');
        }
        next();
      });
    }
  };
};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    enforceMimeTypesPlugin()
  ],
})
