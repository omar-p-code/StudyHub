import type { FC } from 'react';

interface widget {
   children?: React.ReactNode;
}

const Widget: FC<widget> = ({ children }) => {
   return(
      <div className='widget'>
         { children }
      </div>
   )
}
export default Widget