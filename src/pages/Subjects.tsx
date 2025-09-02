import db from "../utilities/db";
import { useLiveQuery } from 'dexie-react-hooks';
import MotionWrapper from '../utilities/motion';
import { useId, lazy, Suspense } from 'react';
import ResultSkeleton from "../components/ResultSkeleton";

const Subject = lazy(() => import('../components/Subject'));

export default function Subjects() {
   const subjects = useLiveQuery(() => db.getAllSubjects(), []);

   return(
      <div className="subjects page flex flex-col gap-4 max-sm:p-2 bg-theme/30">
         <h1 className='title ms-4 font-bold text-2xl hover:text-str-hover hover:tracking-wider transition-all cursor-default duration-300 my-5'>
            Subjects
         </h1>
         
         <div key={useId()} className="subjects-list grid max-sm:grid-cols-[repeat(auto-fill,_minmax(230px,_1fr))] grid-cols-[repeat(auto-fill,_minmax(330px,_1fr))] gap-4 justify-center items-center p-5">
               {subjects?.map((subject) => (
                  <MotionWrapper 
                  key={subject.id}
                  initial={{ opacity: 0, x: -30}}
                  animate={{ opacity: 1, x: 0}}
                  exit={{ opacity: 0, x: -30}}
                  transition={{ duration: 0.4 }}>
                     <Suspense fallback={<ResultSkeleton />}>

                           <Subject 
                              key={subject.id}
                              id={subject.id}
                              name={subject.name} 
                              description={subject.description || 'No description provided for ' + subject.name} 
                              exams={subject.exams} 
                              teacher={subject.teacher || 'unknown'} 
                              fees={subject.fees} 
                              />
                        </Suspense>
                  </MotionWrapper>
               ))}
         </div>
      </div>
   )
}
