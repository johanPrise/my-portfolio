import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Les raccourcis d'import (#components, #store…) sont définis dans package.json, champ « imports »
export default defineConfig({
    plugins: [react(), tailwindcss()],
})
