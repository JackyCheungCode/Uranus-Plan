import * as React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Button,
  DynamicPage,
  DynamicPageHeader,
  DynamicPageTitle,
  NavigationLayout,
  ShellBar,
  SideNavigation,
  SideNavigationGroup,
  SideNavigationItem,
  ThemeProvider,
  Title
} from '@ui5/webcomponents-react';
import { setTheme } from '@ui5/webcomponents-base/dist/config/Theme.js';
import '@ui5/webcomponents-react/dist/Assets.js';
import '@ui5/webcomponents-icons/dist/globe.js';
import '@ui5/webcomponents-icons/dist/menu.js';
import { ForumFilterHeader, ForumFilterProvider, ForumsPage } from './ForumsPage';
import './styles.css';

setTheme('sap_horizon');

function App() {
  const [sidebarVisible, setSidebarVisible] = React.useState(true);
  const sideNavigation = (
    <SideNavigation accessibleName="主导航">
      <SideNavigationGroup text="营销途径" expanded>
        <SideNavigationItem text="改装论坛" icon="globe" selected />
      </SideNavigationGroup>
    </SideNavigation>
  );

  return (
    <div className="uranus-app">
      <NavigationLayout
        mode="Auto"
        header={<div className="uranus-shellbar"><Button icon="menu" design="Transparent" accessibleName="切换侧边栏" onClick={() => setSidebarVisible((visible) => !visible)} /><ShellBar primaryTitle="URANUS" /></div>}
        sideContent={sidebarVisible ? sideNavigation : undefined}
      >
        <ForumFilterProvider>
          <DynamicPage
            className="uranus-dynamic-page"
            titleArea={
              <DynamicPageTitle
                heading={<Title level="H1">改装论坛</Title>}
                snappedHeading={<Title level="H3">改装论坛</Title>}
              />
            }
            headerArea={
              <DynamicPageHeader>
                <ForumFilterHeader />
              </DynamicPageHeader>
            }
          >
            <main className="uranus-main">
              <ForumsPage />
              <footer className="uranus-footer">URANUS · GLOBAL WHEEL BUSINESS</footer>
            </main>
          </DynamicPage>
        </ForumFilterProvider>
      </NavigationLayout>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
