import { NavLink, Link } from 'react-router';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';
const links = [['/rockets', 'Rockets'], ['/team', 'Team'], ['/news', 'News & Events'], ['/outreach', 'Outreach']];
export function SiteHeader() {
 const menu = useDisclosure();
 return <header className="site-header"><Link to="/" className="brand" aria-label="TFRA home"><img src="https://horizons-cdn.hostinger.com/12a965a3-1177-4e6b-a782-86c39023912c/7ab4b1b9c11443f1559cb0a1cee22b0a.png" alt="Turner Fenton Rocketry Association logo" width={58} height={58} style={{objectFit:'contain',flexShrink:0}}/><span>TFRA<small>Turner Fenton Rocketry Association</small></span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([to,label]) => <NavLink key={to} to={to}>{label}</NavLink>)}<Link to="/sponsors" className="nav-sponsor">Sponsor TFRA <ArrowUpRight size={15}/></Link></nav><button className="menu-toggle" {...menu.triggerProps} aria-label={menu.isOpen ? 'Close menu' : 'Open menu'}>{menu.isOpen ? <X/> : <Menu/>}</button>{menu.isOpen && <nav className="mobile-nav" {...menu.panelProps} aria-label="Mobile navigation">{links.concat([['/sponsors','Sponsor TFRA']]).map(([to,label]) => <Link key={to} to={to} onClick={menu.close}>{label}<ArrowUpRight size={18}/></Link>)}</nav>}</header>;
}
