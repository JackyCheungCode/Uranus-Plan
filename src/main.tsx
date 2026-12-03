import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { ForumFilterHeader, ForumFilterProvider, ForumsPage } from './ForumsPage';
import '@porsche-design-system/components-js';
import './styles.css';

function App(){
 const [sidebarOpen,setSidebarOpen]=React.useState(true);
 const toggle=()=>setSidebarOpen(v=>!v);
 return <ForumFilterProvider>
  <div className={`uranus-app ${sidebarOpen?'sidebar-open':'sidebar-closed'}`}>
   <header className="uranus-topbar">
    <div className="uranus-topbar__left">
     <p-button-pure icon="menu-lines" type="button" hide-label="true" aria-label={sidebarOpen?'隐藏侧边栏':'展开侧边栏'} onClick={toggle}/>
     <div className="uranus-brand"><p-heading tag="h1" size="lg">URANUS</p-heading><p-text size="xs" color="contrast-medium">GLOBAL WHEEL BUSINESS</p-text></div>
    </div>
    <p-text className="uranus-system-label" size="xs" color="contrast-medium">BUSINESS DEVELOPMENT WORKSPACE</p-text>
   </header>
   <div className="uranus-shell">
    <aside id="uranus-sidebar" className="uranus-sidebar" aria-hidden={!sidebarOpen}>
     <p-text className="uranus-sidebar__eyebrow" size="xs" color="contrast-medium">WORKSPACE</p-text>
     <nav aria-label="主导航"><p-link-pure href="#forums" icon="community" className="uranus-nav-link">改装论坛</p-link-pure></nav>
     <div className="uranus-sidebar__footer"><p-text size="xs" color="contrast-medium">URANUS</p-text><p-text size="xs" color="contrast-medium">GLOBAL / 2026</p-text></div>
    </aside>
    <main className="uranus-main" id="forums">
     <div className="uranus-page-heading">
      <div><p-text className="uranus-eyebrow" size="xs" color="contrast-medium">CUSTOMER ACQUISITION / CHANNEL DATABASE</p-text><p-heading tag="h2" size="2xl">改装论坛</p-heading><p-text color="contrast-medium" size="sm">全球汽车改装社区与潜在客户渠道</p-text></div>
      <div className="uranus-page-index"><p-text size="xs" color="contrast-medium">CHANNEL INDEX</p-text><p-heading tag="span" size="xl">01</p-heading></div>
     </div>
     <section className="uranus-filter-panel" aria-label="渠道筛选">
      <div className="uranus-filter-panel__heading"><p-heading tag="h3" size="lg">筛选渠道</p-heading><p-text size="xs" color="contrast-medium">REFINE SELECTION</p-text></div>
      <ForumFilterHeader/>
     </section>
     <ForumsPage/>
     <footer className="uranus-footer"><p-text size="xs" color="contrast-medium">URANUS · GLOBAL WHEEL BUSINESS</p-text><p-text size="xs" color="contrast-medium">CHANNEL INTELLIGENCE / 2026</p-text></footer>
    </main>
   </div>
  </div>
 </ForumFilterProvider>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
