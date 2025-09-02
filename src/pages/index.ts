import { lazy } from "react";

const DailyPlanner = lazy(() => import("./DailyPlanner"));
const Dashboard = lazy(() => import("./Dashboard"));
const Notes = lazy(() => import("./Notes"));
const Quizzes = lazy(() => import("./Quizzes"));
const Settings = lazy(() => import("./Settings"));
const Subjects = lazy(() => import("./Subjects"));
const SubjectDetails = lazy(() => import("./SubjectDetails"));

export {
   DailyPlanner,
   Dashboard,
   Notes,
   Quizzes,
   Settings,
   Subjects,
   SubjectDetails
};
