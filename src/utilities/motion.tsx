import { useId } from 'react'
import { motion } from 'framer-motion'
function MotionWrapper({ children, initial, animate, exit, transition }: { 
   children: React.ReactNode; 
   initial?: object; 
   animate?: object; 
   exit?: object; 
   transition?: object; 
}) {
   return (
         <motion.div
            key={`motion-${useId()}`}
            initial={{ opacity: 0, y: -30, ...initial }}
            animate={{ opacity: 1, y: 0, ...animate }}
            exit={{ opacity: 0, y: -30, ...exit }}
            transition={{ duration: 0.4, ...transition }}
            className='w-full'
         >
            {children}
         </motion.div>
   )
}

export default MotionWrapper