import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
export default function NotFound(){return <main id="main" className="not-found section-wrap"><span className="section-kicker">404 / A MISSING REFERENCE</span><h1>This page isn’t<br/><em>in the register.</em></h1><p>Let’s get you back to the bigger picture.</p><Link href="/" className="button button-dark">Back to the homepage <ArrowUpRight size={17}/></Link></main>;}
