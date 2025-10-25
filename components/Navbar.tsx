import Link from 'next/link'
import { Button } from './ui/button'

// icons
import { HomeIcon, Sprout } from 'lucide-react'
import ModeToggle from './ui/ModeToggle'

const Navbar = () => {
  return (
    <nav className='sticky top-0 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 z-50'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='flex justify-between h-16 items-center'>
          <div className='flex items-center'>
            <Link
              href={'/'}
              className='text-xl font-bold text-primary font-moni tracking-wider'
            >
              {/* plant emoji  */}
              🌱 Plantventory
            </Link>
          </div>

          {/* Navbar Components */}
          <div className='hidden md:flex items-center space-x-4'>
            <Button variant='ghost' className='flex items-center gap-2' asChild>
              <Link href='/plants'>
                <Sprout className='w-4 h-4' />
                <span className='hidden lg:inline'>Plants</span>
              </Link>
            </Button>

            <Button variant='ghost' className='flex items-center gap-2' asChild>
              <Link href='/'>
                <HomeIcon className='w-4 h-4' />
                <span className='hidden lg:inline'>Home</span>
              </Link>
            </Button>
            <ModeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
