import { Link } from 'react-router';
import { FaFacebook, FaInstagram, FaTwitter, FaGithub, FaDribbble } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className='bg-slate-200 border-t border-slate-300 mt-auto'>
      <div className='max-w-6xl mx-auto p-4 md:py-8'>
        <div className='sm:flex sm:items-center sm:justify-between'>
          <Link to='/' className='flex items-center mb-4 sm:mb-0'>
            <h1 className='font-bold text-sm sm:text-xl flex flex-wrap'>
              <span className='text-slate-500'>Compa</span>
              <span className='text-slate-700'>SS</span>
            </h1>
          </Link>
          <ul className='flex flex-wrap items-center mb-6 text-sm font-medium text-slate-600 sm:mb-0'>
            <li>
              <Link to='/about' className='hover:underline me-4 md:me-6'>About</Link>
            </li>
            <li>
              <a href='#' className='hover:underline me-4 md:me-6'>Privacy Policy</a>
            </li>
            <li>
              <a href='#' className='hover:underline me-4 md:me-6'>Licensing</a>
            </li>
            <li>
              <a href='#' className='hover:underline'>Contact</a>
            </li>
          </ul>
        </div>
        <hr className='my-6 border-slate-300 sm:mx-auto lg:my-8' />
        <div className='sm:flex sm:items-center sm:justify-between'>
          <span className='text-sm text-slate-500 sm:text-center'>
            © {new Date().getFullYear()}{' '}
            <Link to='/' className='hover:underline'>CompaSS</Link>. All Rights Reserved.
          </span>
          <div className='flex mt-4 space-x-5 sm:justify-center sm:mt-0'>
            <a href='#' className='text-slate-500 hover:text-slate-900'>
              <FaFacebook className='w-4 h-4' />
              <span className='sr-only'>Facebook page</span>
            </a>
            <a href='#' className='text-slate-500 hover:text-slate-900'>
              <FaInstagram className='w-4 h-4' />
              <span className='sr-only'>Instagram page</span>
            </a>
            <a href='#' className='text-slate-500 hover:text-slate-900'>
              <FaTwitter className='w-4 h-4' />
              <span className='sr-only'>Twitter page</span>
            </a>
            <a href='https://github.com/jaypandey7421' target='_blank' rel='noopener noreferrer' className='text-slate-500 hover:text-slate-900'>
              <FaGithub className='w-4 h-4' />
              <span className='sr-only'>GitHub account</span>
            </a>
            <a href='#' className='text-slate-500 hover:text-slate-900'>
              <FaDribbble className='w-4 h-4' />
              <span className='sr-only'>Dribbble account</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
