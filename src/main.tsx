import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { FluentProvider, webLightTheme, Button, Text, Title1, Nav, NavCategory, NavCategoryItem, NavSubItem, NavSubItemGroup, makeStyles, tokens } from '@fluentui/react-components';
import { Globe24Regular, Navigation24Regular, Dismiss24Regular } from '@fluentui/react-icons';
import { ForumsPage } from './ForumsPage';
import './styles.css';
const useStyles = makeStyles({
 app:{minHeight:'100vh',backgroundColor:tokens.colorNeutralBackground2,color:tokens.colorNeutralForeground1},
 header:{height:'64px',display:'flex',alignItems:'center',padding:'0 clamp(16px, 3vw, 32px)',backgroundColor:tokens.colorNeutralBackground1,borderBottom:`1px solid ${tokens.colorNeutralStroke2}`,position:'sticky',top:0,zIndex:20},
 brand:{fontSize:'18px',fontWeight:700,letterSpacing:'0.18em'},
 menuButton:{display:'none',marginLeft:'auto'},
 layout:{display:'grid',gridTemplateColumns:'264px minmax(0, 1fr)',minHeight:'calc(100vh - 64px)','@media (max-width: 760px)':{display:'block'}},
 sidebar:{backgroundColor:tokens.colorNeutralBackground1,borderRight:`1px solid ${tokens.colorNeutralStroke2}`,padding:'24px 12px',position:'sticky',top:'64px',alignSelf:'start',height:'calc(100vh - 64px)',overflowY:'auto'},
 sidebarOpen:{},
 backdrop:{},
 main:{width:'100%',minWidth:0,maxWidth:'1680px',margin:'0 auto',padding:'32px clamp(16px, 3.2vw, 48px) 48px','@media (max-width: 600px)':{padding:'20px 14px 32px'}},
 banner:{minHeight:'152px',display:'flex',alignItems:'center',padding:'30px 36px',marginBottom:'28px',borderRadius:tokens.borderRadiusXLarge,color:tokens.colorBrandForeground2,backgroundColor:tokens.colorBrandBackground2,border:`1px solid ${tokens.colorBrandStroke2}`,'@media (max-width: 600px)':{minHeight:'116px',padding:'22px'}},
 bannerTitle:{color:tokens.colorBrandForeground2,fontSize:'clamp(28px, 4vw, 40px)',fontWeight:600,letterSpacing:'-0.025em'},
 footer:{color:tokens.colorNeutralForeground3,fontSize:tokens.fontSizeBase200,borderTop:`1px solid ${tokens.colorNeutralStroke2}`,marginTop:'36px',paddingTop:'18px'}
});
function App(){
 const s=useStyles(); const [menuOpen,setMenuOpen]=React.useState(false); const [active,setActive]=React.useState('marketing-forums');
 const selectPage=(value:string)=>{setActive(value);setMenuOpen(false);};
 return <div className={s.app}>
  <header className={`${s.header} uranus-header`}><Text className={s.brand}>URANUS</Text><Button className={`${s.menuButton} uranus-mobile-menu`} appearance="subtle" icon={menuOpen?<Dismiss24Regular/>:<Navigation24Regular/>} aria-label={menuOpen?'关闭导航菜单':'打开导航菜单'} onClick={()=>setMenuOpen(v=>!v)}/></header>
  {menuOpen&&<div className={`${s.backdrop} uranus-mobile-backdrop`} onClick={()=>setMenuOpen(false)}/>}
  <div className={s.layout}>
   <aside className={`${s.sidebar} uranus-mobile-sidebar${menuOpen ? ' is-open' : ''}`}>
    <Nav selectedValue={active} onNavItemSelect={(_,data)=>selectPage(String(data.value))} aria-label="主导航">
     <NavCategory value="marketing"><NavCategoryItem icon={<Globe24Regular/>}>营销途径</NavCategoryItem><NavSubItemGroup><NavSubItem value="marketing-forums">改装论坛</NavSubItem></NavSubItemGroup></NavCategory>
    </Nav>
   </aside>
   <main className={s.main}><section className={s.banner}><Title1 className={s.bannerTitle}>改装论坛</Title1></section><ForumsPage/><footer className={s.footer}>URANUS · GLOBAL WHEEL BUSINESS</footer></main>
  </div>
 </div>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><FluentProvider theme={webLightTheme}><App/></FluentProvider></React.StrictMode>);
