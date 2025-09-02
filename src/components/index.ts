import { lazy } from "react";

const Blog = lazy(() => import('./Blog'));
const Card = lazy(() => import('./Card'));
const Card3D = lazy(() => import('./Card3D'));
const Details = lazy(() => import('./Details'));
const Exams = lazy(() => import('./Exams'));
const FontChanger = lazy(() => import('./FontChanger'));
const Footer = lazy(() => import('./Footer'));
const Header = lazy(() => import('./Header'));
const List = lazy(() => import('./List'));
const Note = lazy(() => import('./Note'));
const Notifications = lazy(() => import('./Notifications'));
const PDFReader = lazy(() => import('./PDFReader'));
const Question = lazy(() => import('./Question'));
const Quiz = lazy(() => import('./Quiz'));
const Schedule = lazy(() => import('./Schedule'));
const Search = lazy(() => import('./Search'));
const Slider = lazy(() => import('./Slider'));
const Subject = lazy(() => import('./Subject'));
const Summary = lazy(() => import('./Summary'));
const Task = lazy(() => import('./Task'));
const ThemeChanger = lazy(() => import('./ThemeChanger'));
const Widget = lazy(() => import('./Widget'));
const AddSubject = lazy(() => import('./AddSubject'));

export {
   Blog,
   Card,
   Card3D,
   Details,
   Exams,
   FontChanger,
   Footer,
   Header,
   List,
   Note,
   Notifications,
   PDFReader,
   Question,
   Quiz,
   Schedule,
   Search,
   Slider,
   Subject,
   Summary,
   Task,
   ThemeChanger,
   Widget,
   AddSubject
};
