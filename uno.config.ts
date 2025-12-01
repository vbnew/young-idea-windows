import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetUno,
} from 'unocss'
export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons(),
  ],
  theme: {
    colors: {
      primary: '#1E90FF',
      success: '#4CAF50',
      danger: '#F44336',
      wrap: '#F8FAFC',
      white: '#FFFFFF',
    },
  },
  rules: [
    // 自定义原子类规则
    ['m-5', { margin: '1.25rem' }],
  ],
  content: {
    pipeline: {
      include: [
        './src/**/*.{ts,tsx,js,jsx}', // 扫描所有 React 组件
        './*.html',
        './App.tsx'
        // 扫描根目录 HTML
      ],
      exclude: [
        'node_modules/**/*',
        'dist/**/*',
        '.git/**/*'
      ]
    },
  },
})
