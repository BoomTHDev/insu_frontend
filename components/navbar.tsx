import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  return (
    <nav className='h-20 bg-primary text-white flex justify-between items-center px-4'>
      <Link href='/' className='relative aspect-square h-14'>
        <Image
          src='/img/logo.jpeg'
          alt='Logo'
          fill
          className='object-cover rounded-sm'
        />
      </Link>
      <div className='flex items-center gap-3'>
        <Link href='/sign-up'>
          <button className='secondary-btn'>สมัครสมาชิก</button>
        </Link>
        <Link href='/sign-in'>
          <button className='accent-btn'>เข้าสู่ระบบ</button>
        </Link>
      </div>
    </nav>
  )
}
