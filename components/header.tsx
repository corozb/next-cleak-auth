import Logo from '@/components/logo'
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from './ui/button'

export default function Header() {
  return (
    <header className='bg-background/50 fixed top-0 right-0 left-0 z-50 py-6 backdrop-blur-sm'>
      <div className='container'>
        <div className='flex items-center justify-between'>
          <Logo />
          <div className='flex items-center justify-center gap-6'>
            <ThemeToggle />
            <SignedOut>
              <SignInButton>
                <Button>Sign in</Button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </div>
      </div>
    </header>
  )
}
