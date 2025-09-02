import { useState } from "react";
import { savePDF } from "./fileStorage";

export function useFiles() {
   const [files, setFiles] = useState<File[]>([]);

   async function addFile(file: File) {
      await savePDF(file);
      setFiles([...files, file]);
   }

   return [ files, addFile ];
}
