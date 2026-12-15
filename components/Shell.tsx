import { Onest } from "next/font/google";
import type { Locale } from "./content";
import "../app/globals.css";

const sans = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest", display: "optional" });

// Runs before paint: saved theme, else the OS setting. No flash of the wrong theme.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

// Section entrances. Only this script hides anything, so without JS every part is simply visible.
const riseScript = `(function(){if(!('IntersectionObserver' in window))return;var d=document.documentElement;d.classList.add('rise');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px 8% 0px'});var els=document.querySelectorAll('[data-rise]');els.forEach(function(el){io.observe(el)});var t=0;addEventListener('scroll',function(){if(t)return;t=requestAnimationFrame(function(){t=0;els.forEach(function(el){if(!el.classList.contains('in')&&el.getBoundingClientRect().top<innerHeight){el.classList.add('in');io.unobserve(el)}})})},{passive:true})})()`;

export default function Shell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: riseScript }} />
      </body>
    </html>
  );
}
