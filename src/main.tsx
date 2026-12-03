import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { ForumFilterHeader, ForumFilterProvider, ForumsPage } from './ForumsPage';
import '@porsche-design-system/components-js';
import './styles.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const menuButton = React.createElement('p-button-pure', {
    icon: 'menu-lines',
    type: 'button',
    'hide-label': 'true',
    'aria-label': sidebarOpen ? '隐藏侧边栏' : '展开侧边栏',
    'aria-expanded': sidebarOpen,
    'aria-controls': 'uranus-sidebar',
    onClick: () => setSidebarOpen((open) => !open)
  }, sidebarOpen ? '隐藏导航' : '展开导航');

  return (
    <ForumFilterProvider>
      <div className={`uranus-app ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <header className="uranus-topbar">
          <div className="uranus-topbar__left">
            {menuButton}
            <div className="uranus-brand">
              <p-heading tag="h1" size="lg">URANUS</p-heading>
              <span>GLOBAL WHEEL BUSINESS</span>
            </div>
          </div>
          <div className="uranus-topbar__right">
            <span className="uranus-system-label">BUSINESS DEVELOPMENT WORKSPACE</span>
          </div>
        </header>

        <div className="uranus-shell">
          <aside id="uranus-sidebar" className="uranus-sidebar" aria-hidden={!sidebarOpen}>
            <div className="uranus-sidebar__eyebrow">WORKSPACE</div>
            <nav aria-label="主导航">
              <a className="uranus-nav-item is-active" href="#forums" aria-current="page">
                <span className="uranus-nav-item__mark"></span>
                <span>改装论坛</span>
                <span className="uranus-nav-item__count">01</span>
              </a>
            </nav>
            <div className="uranus-sidebar__footer">
              <span>URANUS</span>
              <span>GLOBAL / 2026</span>
            </div>
          </aside>

          <main className="uranus-main" id="forums">
            <div className="uranus-page-heading">
              <div>
                <p className="uranus-eyebrow">CUSTOMER ACQUISITION / CHANNEL DATABASE</p>
                <p-heading tag="h2" size="2xl">改装论坛</p-heading>
                <p-text color="contrast-medium" size="sm">全球汽车改装社区与潜在客户渠道</p-text>
              </div>
              <div className="uranus-page-index">CHANNEL INDEX <strong>01</strong></div>
            </div>

            <section className="uranus-filter-panel" aria-label="渠道筛选">
              <div className="uranus-filter-panel__heading">
                <p-heading tag="h3" size="sm">筛选渠道</p-heading>
                <span>REFINE SELECTION</span>
              </div>
              <ForumFilterHeader />
            </section>

            <ForumsPage />
            <footer className="uranus-footer">
              <span>URANUS · GLOBAL WHEEL BUSINESS</span>
              <span>CHANNEL INTELLIGENCE / 2026</span>
            </footer>
          </main>
        </div>
      </div>
    </ForumFilterProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>
);
