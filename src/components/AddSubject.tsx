import MotionWrapper from "../utilities/motion";
import { useId, useRef } from "react";
import db from "../utilities/db";

interface AddSubjectProps {
   subjectId?: number;
   edit?: boolean;
}

function checkValidData(name: React.RefObject<HTMLInputElement | null>, teacher: React.RefObject<HTMLInputElement | null>, fees: React.RefObject<HTMLInputElement | null>, id: number) {
   console.log(id)
   if (!name.current?.value || !teacher.current?.value || !fees.current?.value) {
      // console.log(true)
      const inputs = id? document.querySelectorAll(`.Subject[id='${id}'] .control-subjects .input`): document.querySelectorAll('.control-subjects .input');
      console.log(inputs)
      inputs.forEach((input) => {
         // console.log(input)
         if (!input.querySelector('input')?.value) {
            input.classList.add('animate-bounce', 'ring-2', 'ring-red-500');
            setTimeout(() => {
               input.classList.remove('animate-bounce', 'ring-2', 'ring-red-500');
            }, 2500);
         }
      });
      return false;
   }
   return true;
}

function clearInputs(...inputs: React.RefObject<HTMLInputElement | null>[]) {
   inputs.forEach(input => {
      if (input.current) input.current.value = '';
   });
}

export default function AddSubject({ subjectId, edit }: AddSubjectProps) {
   const name = useRef<HTMLInputElement>(null);
   const description = useRef<HTMLInputElement>(null);
   const teacher = useRef<HTMLInputElement>(null);
   const fees = useRef<HTMLInputElement>(null);
   const details = useRef<HTMLInputElement>(null);

   function addSubject(e: React.FormEvent) {
      e.preventDefault();
      if (!checkValidData(name, teacher, fees, (subjectId as number))) return;

      const detailsObj: { [key: string]: string } = {};
      details.current?.value.split(',').forEach(detail => {
         const [key, value] = detail.split(':').map(item => item.trim());
         if (key && value) detailsObj[key] = value;
      });

      db.subjects.add({
         name: JSON.stringify(name.current?.value),
         description: JSON.stringify(description.current?.value) || 'No description Provided',
         teacher: JSON.stringify(teacher.current?.value) || 'No Teacher Name Provided',
         fees: fees.current? parseInt(fees.current.value): 0,
         details: detailsObj,
         exams: []
      }).then(() => {
         clearInputs(name, description, teacher, fees, details);
      }).catch((err) => {
         alert('Error adding subject: ' + err);
      });
   }

   function deleteSubject() {
      if (!subjectId) return;
      document.querySelector(`div[id='${subjectId}']`)
         db.subjects.delete(subjectId).catch((err) => {
            alert('Error deleting subject: ' + err);
         });
   }

   function updateSubject() {

      if (!subjectId) return;
      db.getSubject(subjectId).then((subject) => {
         if (!subject) return;
         if (name.current && description.current && teacher.current && fees.current && details.current) {
            name.current.value = subject.name;
            description.current.value = subject.description?.replaceAll('"', '') || '';
            teacher.current.value = subject.teacher?.replaceAll('"', '') || '';
            fees.current.value = subject.fees?.toString() || '0';
            details.current.value = Object.entries(subject.details || {}).map(([key, value]) => `${key}: ${value}`).join(', ');
         }
      })

      db.updateSubject(subjectId as number, {
         name: name.current?.value || '',
         description: description.current?.value || '',
         teacher: teacher.current?.value || '',
         fees: parseInt(fees.current?.value || '0') || 0,
         details: details.current?.value.split(',').reduce((acc, detail) => {
            const [key, value] = detail.split(':').map(item => item.trim());
            if (key && value) acc[key] = value;
            return acc;
         }, {} as { [key: string]: string })
      });
      clearInputs(name, description, teacher, fees, details);
   }

   return (
      <MotionWrapper
         key={`add-subject-${subjectId}`}
         initial={{ opacity: 0, x: 30 }}
         animate={{ opacity: 1, x: 0 }}
         exit={{ opacity: 0, x: -30 }}
         transition={{ duration: 0.4, delay: 0.4 }}
      >
         <div className="control-subjects p-5 ring-1 ring-theme/50 rounded-md bg-theme/20 backdrop-blur-md flex flex-col justify-between items-start gap-3 min-h-52 w-full">
            {/* inputs */}
            <div className="input"><input key={useId()} type="text" ref={name} placeholder='name' name={`name-${useId()}`} id={useId()}/></div>
            <div className="input"><input type="text" ref={description} placeholder='description' key={useId()} id={useId()} name={`description-${useId()}`}/></div>
            <div className="input"><input key={useId()} id={useId()} name={`teacher-${useId()}`} type="text" ref={teacher} placeholder='teacher' /></div>
            <div className="input"><input key={useId()} id={useId()} name={`fees-${useId()}`} type="number" ref={fees} placeholder='fees' /></div>
            <div className="input"><input key={useId()} id={useId()} name={`details-${useId()}`} type="text" ref={details} placeholder='key:value,...' /></div>
            <div className="buttons flex gap-3 w-full">
            <button key={useId()} className="add-subject flex-1 min-w-5/12 btn" onClick={addSubject}>Add Subject</button>
            <button key={useId()} className={`delete-subject flex-1 min-w-5/12 btn ${edit || 'hidden'}`} onClick={deleteSubject}>Delete Subject</button>
            </div>
            <button className={`update-subject w-full btn ${edit || 'hidden'}`} onClick={updateSubject}>Update Subject</button>
         </div>
      </MotionWrapper>
   );
}
