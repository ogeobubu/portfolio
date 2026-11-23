import { defineConfig, loadEnv } from 'vite';
import { title, description, siteUrl, escapeHtml } from './scripts/seo.mjs';
import { compression } from 'vite-plugin-compression2'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig(({ mode }) => {
  const url = siteUrl(process.env.VITE_SITE_URL || loadEnv(mode, process.cwd(), '').VITE_SITE_URL);
  return {
  base: '/',
  plugins: [
    {
      name: 'portfolio-seo',
      transformIndexHtml(html) {
        return html.replaceAll('__SITE_URL__', escapeHtml(url)).replaceAll('__SEO_TITLE__', escapeHtml(title)).replaceAll('__SEO_DESCRIPTION__', escapeHtml(description));
      },
    },
    compression({
      algorithms: ['gzip', 'brotliCompress'],
      exclude: [/\.(br|gz)$/, /stats\.html$/],
    }),
    // Bundle analyzer for optimization insights
    visualizer({
      filename: 'dist/stats.html',
      open: false,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
  assetsInclude: ['**/*.png', '**/*.jpg', '**/*.pdf', '**/*.webp', '**/*.svg'],
  
  // Build optimization
  build: {
    manifest: true,
    // Enable source maps for debugging
    sourcemap: false,
    
    // Optimize chunk size
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          // Vendor chunks
          'react-vendor': ['react', 'react-dom'],
          'icons-vendor': ['lucide-react'],
        },
        
        // Optimize asset file names for better caching
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.')
          const ext = info[info.length - 1]
          if (/png|jpe?g|svg|gif|tiff|bmp|ico|webp/i.test(ext)) {
            return `assets/images/[name]-[hash][extname]`
          }
          if (/woff2?|eot|ttf|otf/i.test(ext)) {
            return `assets/fonts/[name]-[hash][extname]`
          }
          return `assets/[name]-[hash][extname]`
        },
        
        // Optimize chunk file names
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },
    
    // Enable minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug', 'console.warn'],
      },
    },
    
    // Optimize CSS
    cssCodeSplit: true,
    
    // Set chunk size warning limit
    chunkSizeWarningLimit: 1000,
  },
  
  // Development server optimization
  server: {
    strictPort: true,
    host: true,
    // Enable compression in development

    // Optimize HMR
    hmr: {
      overlay: false,
    },
  },
  
  // Preview server optimization
  preview: {

    host: true,
  },
  
  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'lucide-react',
    ],
  },
  
  // CSS optimization
  css: {
    devSourcemap: false,
  },
  };
});
