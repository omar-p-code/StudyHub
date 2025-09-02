import { Routes, Route, useLocation } from "react-router-dom";
import { DailyPlanner, Dashboard, Notes, Quizzes, Settings, SubjectDetails, Subjects} from './pages';
import { Header } from './components';
import observer from './utilities/observer.ts';
import { useEffect } from 'react';
import { AnimatePresence } from "framer-motion";
import { Suspense } from 'react';
import ResultSkeleton from "./components/ResultSkeleton.tsx";

export default function App() {
   const location = useLocation();
   
   useEffect(() => {
      const element = document.querySelectorAll('.observer, .observer-rev')
      element.forEach(el => observer.observe(el))
      return () => {
         element.forEach(el => observer.unobserve(el))
      }
   }, [location.pathname])

   return (
      <>
      <Header />
      <AnimatePresence mode="wait">
         <Suspense fallback={<ResultSkeleton />}>
         <Routes location={location} key={location.pathname}>
            <Route path="/daily" element={<DailyPlanner />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/quizzes" element={<Quizzes />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/subjects/subject/:id" element={<SubjectDetails />} />
         </Routes>
         </Suspense>
      </AnimatePresence>
      </>
   )
}