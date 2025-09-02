import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from 'react';
import db from "../utilities/db";
import MotionWrapper from "../utilities/motion";


interface Subject {
   id?: number;
   name: string;
   description?: string;
   exams: number[];
   teacher?: string;
   fees: number;
   details?: object;
}
export default function Details() {
   const { id } = useParams();
   const [ subject, setSubject ] = useState<Subject | null>(null);
   console.log(id);
   
   useEffect(() => {
      async function fetchData() {
         const data = await db.getSubject(parseInt(id || '0'));
         console.log(data);
         return data;
      }
      if (id) {
         fetchData().then(data => setSubject(data ?? null));
      }
   }, [id]);


   return(
      <MotionWrapper>
         <div className="syllabus p-5 bg-theme/30 soon">
         <h1 className='title w-fit cursor-default font-bold text-xl hover:text-str-hover hover:tracking-wider transition-all duration-200'>
            Subject Syllabus
         </h1>

         <div className="syllabus-details">
            Coming Soon!!
         </div>

         </div>

         <div className="details p-5 bg-theme/30">
         <h1 className='title w-fit cursor-pointer font-bold text-xl hover:text-str-hover hover:tracking-wider transition-all duration-200'><Link to='/subjects'>Subject Details</Link></h1>
         <MotionWrapper>
         { subject ? (
            <div className="subject-details mt-4 flex flex-col gap-2 ring-2 ring-theme rounded-md p-4 min-w-fit max-w-full bg-theme/20">
               <h2 className="title">name: {subject.name.replaceAll('"', '')}</h2>
               <p className='description text-sm'>{subject.description?.replaceAll('"', '')}</p>
               <p className='description text-sm'>Teacher: {subject.teacher?.replaceAll('"', '')}</p>
               <p className='description text-sm'>Fees: {subject.fees} L.E</p>
               <h3>Exams:</h3>
               <ul className="exams-list list-disc list-inside flex gap-5 flex-wrap">
                  { subject.exams.map(examId => (
                     <li key={examId}>Exam ID: {examId}</li>
                  ))}
               </ul>
               { subject.details && (
                  <div>
                     <h3>Additional Details:</h3>
                     <ul className="details-list list-disc list-inside flex gap-5 flex-wrap">
                     {Object.entries(subject.details).map(([key, value]) => (
                        <li key={key}><strong>{key}:</strong> {String(value)}</li>
                     ))}
                     </ul>
                  </div>
               ) }
            </div>
         ) : (
            <p>Loading subject details...</p>
         ) }
      </MotionWrapper>
      </div>
      </MotionWrapper>
   )
}