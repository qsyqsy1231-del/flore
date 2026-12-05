import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel 배포용 설정 — `npm run build` 결과물은 dist/ 에 생성됩니다.
// 라우팅은 해시(#process, #data …) 방식이라 서버 리라이트 설정이 필요 없습니다.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
