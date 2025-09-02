// import { useParams } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { FC } from 'react';
import { Widget, Search, AddSubject } from '../components';
// import Settings from './Settings';
// import Settings from './Settings';
// import { faCoffee,faGear, faCheckCircle } from "@fortawesome/free-solid-svg-icons";
// import { faSmile } from "@fortawesome/free-regular-svg-icons";
// import { faGithub } from "@fortawesome/free-brands-svg-icons";

// interface DashboardProps {
// }

const Dashboard: FC = () => {


  return (
    <div className="dashboard sm:container page max-w-[80vw] grid grid-cols-[repeat(auto-fill,_minmax(350px,1fr))] max-sm:grid-cols-[repeat(auto-fill,_minmax(200px,1fr))] max-md:grid-cols-[repeat(auto-fill,_minmax(200px,1fr))] mx-auto rounded-md my-2 gap-4 p-5 max-sm:p-2 bg-theme/30 max-sm:mx-[10vw] min-h-[70vh]">
        <Widget>
          <Search />
        </Widget>
        <Widget>
          <AddSubject />
        </Widget>
    </div>
  )
}

export default Dashboard
