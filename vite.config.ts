import { defineConfig } from 'vite'
import { reactRouter } from '@react-router/dev/vite'
import babelPlugin from 'vite-plugin-babel'
import path from 'path';

const babelConfig = {
	plugins: [
		["babel-plugin-react-compiler", {}]
	],
	presets: ["@babel/preset-typescript"]
};

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './app'),
      '@pages': path.resolve(__dirname, './app/pages'),
      '@components': path.resolve(__dirname, './app/components')
    }
  },
  plugins: [
    babelPlugin({
      babelConfig,
      include: ["./src/**/*"],
			filter: (name) => name.endsWith("tsx"),
    }),
    reactRouter()
  ],
})
