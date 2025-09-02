import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { faBars } from '@fortawesome/free-solid-svg-icons'

export default function Header() {
   const [active, setActive] = useState<string>('home');
   const nav = useRef<HTMLDivElement>(null);
   const location = useLocation();

   // Update active link based on current path
   useEffect(() => {
      const path = location.pathname.replace('/', '');
      console.log(path)
      if (path) {
         setActive(path);
      } else {
         setActive('home');
      }
   }, [location.pathname]);

   function bars(e: React.MouseEvent) {
      e.stopPropagation();
      nav.current?.classList?.toggle('max-sm:opacity-0')
      nav.current?.classList?.toggle('max-sm:translate-x-full')
   }

   document.documentElement?.addEventListener('click', (e) => {
      if(nav.current && !nav.current.classList.contains('max-sm:opacity-0') && !(e.target as HTMLElement).classList.contains('.bars')){
         console.log(e.target)
         console.log('click')
         nav.current.classList.add('max-sm:opacity-0');
         nav.current.classList.add('max-sm:translate-x-full');
      }
   })

   return (
      <header className='bg-theme relative text-str-theme w-full shadow-sm shadow-shadow/50 flex justify-between items-center py-2 px-4 '>
         <div className="logo">
            <Link to="/" className='link text-2xl font-bold'>
               StudyHub
            </Link>
         </div>
         <div className='bars sm:hidden' onClick={bars}><FontAwesomeIcon icon={faBars}/></div>
         <nav ref={nav} className='flex flex-row transition duration-300 p-4 gap-4 justify-evenly text-white flex-wrap max-sm:opacity-0 max-sm:translate-x-full max-sm:absolute max-sm:right-0 max-sm:top-10 max-sm:flex-col z-20 rounded-md bg-theme/30 max-sm:h-75 max-sm:w-50'>
            <Link 
               className={`link ${active.includes('home')? 'active':''}`} 
               to="/"
            >Dashboard</Link>
            <Link 
               className={`link ${active.includes('subjects')? 'active':''}`} 
               to="/subjects"
               >Subjects</Link>
            <Link 
               className={`link ${active.includes('notes')? 'active':''} soon`} 
               to="/notes"
               >Notes</Link>
            <Link 
               className={`link ${active.includes('quizzes')? 'active':''} soon`} 
               to="/quizzes"
               >Quizzes</Link>

            <Link 
               className={`link ${active.includes('daily-planner')? 'active':''} soon`} 
               to="/daily"
               >Daily planner</Link>
         </nav>
      </header>
   )
}