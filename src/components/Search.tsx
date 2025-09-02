import { useId, useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faSearch } from '@fortawesome/free-solid-svg-icons';
import MotionWrapper from '../utilities/motion';
import ResultSkeleton from './ResultSkeleton';
import observer from '../utilities/observer';
import { useLocation } from 'react-router-dom';
// import Widget from './Widget'

interface Results {
   title: string;
   description: string;
}
export default function Search() {
const id = useId();
   const [loading, setLoading] = useState(true);
   const [results, setResults] = useState<Results[]>([]);
   const location = useLocation();
   
   useEffect(() => {
      const element = document.querySelectorAll('.observer, .observer-rev')
      element.forEach(el => observer.observe(el))
      return () => {
         element.forEach(el => observer.unobserve(el))
      }
   }, [location.pathname, results])

   useEffect(() => {
      setTimeout(() => {
         setLoading(false);
         setResults(Array(5).fill({
            title: 'Result Title',
            description: 'This is a description of the result item. It provides more details about the item.'
         }))
      }, 2000);
   }, []);

   return(
      <>
         <div className='search relative p-1 soon'>
      <MotionWrapper>
               <div className="input flex gap-5 w-full mt-5" key={id}>
                  <input type='text' id={id} key={id} placeholder='Search By Name, title'/>
                  <div className="icons  flex gap-2">
                     <div className="search-icon cursor-pointer transition duration-300 text-str-hover hover:text-hover">
                        <FontAwesomeIcon icon={faSearch} className='drop-shadow-sm drop-shadow-black'/>
                     </div>
                     <div className="filter-icon cursor-pointer transition duration-200 text-str-hover hover:text-hover">
                        <FontAwesomeIcon icon={faFilter} className='drop-shadow-sm drop-shadow-black'/>
                     </div>
                  </div>
               </div>
               </MotionWrapper>
               <div className="results relative w-full bg-theme/50 backdrop-blur-md rounded-md p-4 flex flex-col gap-4">
                  {loading ? (
                     <>
                        <ResultSkeleton />
                        <ResultSkeleton />
                        <ResultSkeleton />
                     </>
                  ) : (
                     results.map((result, index) => (
                        <div key={index} className="result-item observer p-3 ring-1 ring-theme/50 rounded-md bg-theme/20 backdrop-blur-md flex flex-col gap-2 hover:ring-4 hover:ring-theme transition-all duration-400 cursor-pointer">
                           <h3 className="title font-bold text-lg">{result.title}</h3>
                           <p className="description text-sm">{result.description}</p>
                        </div>
                     ))
                  )}
               </div>
         </div>
      </>
   )
}