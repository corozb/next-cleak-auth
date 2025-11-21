import Link from 'next/link'

export default function Logo() {
  return (
    <div className='flex gap-6'>
      <Link href='/' className='font-semibold'>
        Home
      </Link>
      <Link href='/protected/client' className='font-semibold'>
        Client
      </Link>
      <Link href='/protected/server' className='font-semibold'>
        Server
      </Link>
      <Link href='/api/me' className='font-semibold'>
        Who am I?
      </Link>
    </div>
  )
}
