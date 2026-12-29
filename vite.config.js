import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  // 開発サーバーはこの PC だけで待ち受ける（既定）。
  // 同じネットワークの Quest などから開くときだけ、`npm run dev -- --host` で起動する。
});
