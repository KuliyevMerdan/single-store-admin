import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

//https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), basicSsl()],
  server: {
    host: 'sma.internal',
    https: {
      cert: readFileSync(resolve('sma.internal.pem')),
      key: readFileSync(resolve('sma.internal-key.pem')),
    },
  },
})

// export default defineConfig({
//   plugins: [react()],
// })