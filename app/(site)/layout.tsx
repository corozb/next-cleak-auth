import Header from '@/components/header'
import Footer from '@/components/footer'
import { ClerkProvider } from '@clerk/nextjs'

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <div className='flex min-h-screen flex-col'>
        <Header />
        <main className='flex-1'>{children}</main>
        <Footer />
      </div>
    </ClerkProvider>
  )
}
