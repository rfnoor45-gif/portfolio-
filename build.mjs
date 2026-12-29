// Build: bundles src/ into dist/ (app.js + app.css) and copies public/ + index.html.
// Usage: node build.mjs            (production build)
//        node build.mjs --serve    (dev server at http://localhost:5173)
import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const serve = process.argv.includes('--serve');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('public', 'dist', { recursive: true });
cpSync('index.html', 'dist/index.html');

const options = {
  entryPoints: { app: 'src/main.jsx' },
  bundle: true,
  outdir: 'dist',
  minify: !serve,
  sourcemap: serve,
  jsx: 'automatic',
  target: ['chrome90', 'safari15', 'firefox90'],
  loader: { '.js': 'jsx' },
  define: { 'process.env.NODE_ENV': serve ? '"development"' : '"production"' },
  legalComments: 'none',
  logLevel: 'info',
};

if (serve) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  await ctx.serve({ servedir: 'dist', port: 5173 });
} else {
  await esbuild.build(options);
}
