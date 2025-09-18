import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
resolve: {
    alias: {
      // src 폴더로의 절대 경로 별칭 설정 (필요 시)
      '@': '/src',
    },
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'], // 확장자 목록에 .tsx 추가
  },
  plugins: [react()],
  optimizeDeps: {
    include: ['@radix-ui/react-avatar'],
  },
});
