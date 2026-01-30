import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  server: {
    host: true, // Listen on all network interfaces
    port: 3000,      // Ensure it stays on port 3000
    strictPort: true, // Don't switch ports if 3000 is taken
    allowedHosts: [
      'dsa-app-temp-test.loca.lt',
      'localhost',
      '127.0.0.1',
      '0.0.0.0',
      '.loca.lt'
    ],
  },
});
