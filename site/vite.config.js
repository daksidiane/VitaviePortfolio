import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.VITE_BASE ?? (process.env.NETLIFY ? '/' : '/VitaviePortfolio/'),
})
