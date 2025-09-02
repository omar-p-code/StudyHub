// components/ResultSkeleton.tsx
export default function ResultSkeleton() {
return (
   <div className="animate-pulse flex w-full flex-col gap-2 p-3 bg-theme/30 rounded-lg">
      <div className="h-4 bg-gray-400/40 rounded w-1/3"></div>
      <div className="h-3 bg-gray-400/30 rounded w-full"></div>
      <div className="h-3 bg-gray-400/30 rounded w-5/6"></div>
   </div>
);
}