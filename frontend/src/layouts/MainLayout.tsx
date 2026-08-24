import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Header />
      <main className="app-shell">{children}</main>
      <Footer />
    </div>
  )
}
