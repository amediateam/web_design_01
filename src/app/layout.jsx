import '@/styles/globals.css';
import {GeistSans} from 'geist/font/sans';
export const metadata={title:'Portfolio reconstruction — development preview',description:'Independent development scaffold; not the original production site.',robots:{index:false,follow:false}};
export default function RootLayout({children}){return <html lang="en"><body className={GeistSans.className}>{children}</body></html>;}
