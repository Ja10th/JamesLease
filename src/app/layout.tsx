import type {Metadata,Viewport} from 'next';
import {Nav,Footer} from '@/components/Shell';
import {site} from '@/content/site';
import './globals.css';
export const metadata:Metadata={title:{default:'James Oluwaleye — Commercial Lease Abstraction',template:'%s — James Oluwaleye'},description:'Independent commercial lease abstraction and document organisation. Clear, source-referenced Excel lease registers for property owners and management teams.',...(site.url?{metadataBase:new URL(site.url)}:{}),openGraph:{title:'James Oluwaleye — The detail. The difference.',description:site.descriptor,type:'website',...(site.url?{images:[{url:'/images/social.jpg',width:1200,height:630}]}:{})},robots:{index:true,follow:true}};
export const viewport:Viewport={themeColor:'#f3f1eb'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en-GB"><body id="top"><Nav/>{children}<Footer/></body></html>;}
