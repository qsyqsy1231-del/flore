import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 배포용 설정
// base: './' → 저장소 이름과 상관없이(https://계정.github.io/저장소/) 모든 이미지·파일 경로가 동작합니다.
// 페이지 이동은 해시(#process, #data …) 방식이라 새로고침해도 404가 나지 않습니다.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
