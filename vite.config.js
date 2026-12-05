import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          const userModules = [
            '/src/pages/User.vue',
            '/src/pages/UserOrder.vue',
            '/src/pages/UserProfile.vue',
            '/src/pages/UserWishlist.vue',
            '/src/components/UserHeader.vue',
            '/src/components/UserOrderFooter.vue',
            '/src/components/UserWishlistFooter.vue'
          ]

          if (userModules.some(module => id.endsWith(module))) {
            return 'users'
          }
        }
      }
    }
  }
})
