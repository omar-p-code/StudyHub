function callback(entries: IntersectionObserverEntry[]) {
   entries.forEach((entry) => {
      if (entry.isIntersecting) {
         console.log()
         entry.target.classList.remove('observer');
         entry.target.classList.add('show');
      }else {
         entry.target.classList.remove('show');
         entry.target.classList.add('observer');
      }
   });
}

const options: IntersectionObserverInit = {
   root: null,
   threshold: 0,
   rootMargin: "1000px"
}

const observer = new IntersectionObserver(callback, options);
export default observer