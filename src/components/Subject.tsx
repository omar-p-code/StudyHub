// import { useRef, useState } from 'react';
import AddSubject from './AddSubject';
import MotionWrapper from '../utilities/motion';
import { Link } from 'react-router-dom';

interface SubjectType {
   id?: number;
   name: string;
   description: string;
   exams: number[];
   teacher: string;
   fees: number;
   details?: object;
}

export default function Subject({ id, name, description, teacher, exams, fees }: SubjectType) {
   // const hide = useRef<HTMLDivElement>(null);

   // function hideEdit() {
   //    hide.current?.classList.toggle('hide');
   //    hide.current?.classList.toggle('show');
   // }

   return(
      <div className='Subject p-5 ring-1 ring-theme/50 rounded-md bg-theme/20 backdrop-blur-md flex flex-col justify-between items-start gap-4 min-h-52' key={`id`} id={id?.toString()}>
         <MotionWrapper>
            <h3 className="name title cursor-pointer font-bold text-xl hover:text-str-hover hover:tracking-wider transition-all duration-200 w-fit">
               <Link to={`subject/${id}`}>{name.replaceAll("\"", '') || 'Unnamed Subject'}</Link>
            </h3>


         <p className="description">
            {description.replaceAll("\"", '') || `No description provided for ${name.replaceAll("\"", '')}`}
         </p>

         <div className="details flex flex-col gap-0">
            <p className="description">Teacher: <span className="title">{teacher.replaceAll("\"", '') || 'unkown'}</span></p>
            <p className="description">Fees: <span className="title">{fees || 0}</span></p>
            <p className="description exams">Exams: <span className="title">{exams || 0}</span></p>
            <p className="description Files">Files: <span className="title">0</span></p>
         </div>
         </MotionWrapper>
         <AddSubject subjectId={id} edit={true}/>
      </div>
   )
}