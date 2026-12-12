/** Runs before first paint (inline in <head>) so there is no flash and no layout shift. */
export const preloaderScript = `try{if(!sessionStorage.getItem('ww-pre')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('ww-preload');sessionStorage.setItem('ww-pre','1')}}catch(e){}`;
