import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { FluentProvider, webLightTheme, Button, Card, CardHeader, Text, Title1, Title2, Body1, Caption1, Tab, TabList, Nav, NavCategory, NavCategoryItem, NavSubItem, NavSubItemGroup, Divider, Badge, Tag, Table, TableHeader, TableHeaderCell, TableRow, TableCell, TableBody, makeStyles, tokens } from '@fluentui/react-components';
import { Home24Regular, Building24Regular, AppsList24Regular, People24Regular, Document24Regular, ArrowUpRight24Regular, Globe24Regular } from '@fluentui/react-icons';
import './styles.css';
import { ForumsPage } from './ForumsPage';

type PageKey = 'marketing-forums' | 'overview' | 'architecture' | 'products' | 'business' | 'manufacturing' | 'separation';
type WorkflowKey = 'brand' | 'oem' | 'supply' | 'custom';

const useStyles = makeStyles({
  app: { minHeight: '100vh', backgroundColor: tokens.colorNeutralBackground2, color: tokens.colorNeutralForeground1 },
  header: { height: '56px', display: 'flex', alignItems: 'center', gap: tokens.spacingHorizontalL, padding: `0 ${tokens.spacingHorizontalXXL}`, backgroundColor: tokens.colorNeutralBackground1, borderBottom: `1px solid ${tokens.colorNeutralStroke2}`, position: 'sticky', top: 0, zIndex: 10 },
  brand: { fontSize: '16px', fontWeight: 700, letterSpacing: '0.16em' },
  headerMeta: { marginLeft: 'auto', color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase200 },
  layout: { display: 'grid', gridTemplateColumns: '264px minmax(0, 1fr)', minHeight: 'calc(100vh - 56px)', '@media (max-width: 760px)': { gridTemplateColumns: '1fr' } },
  sidebar: { backgroundColor: tokens.colorNeutralBackground1, borderRight: `1px solid ${tokens.colorNeutralStroke2}`, padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalM}`, position: 'sticky', top: '56px', alignSelf: 'start', height: 'calc(100vh - 56px)', overflowY: 'auto', '@media (max-width: 760px)': { position: 'static', height: 'auto', borderRight: 'none', borderBottom: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingVerticalS } },
  main: { width: '100%', minWidth: 0, maxWidth: '1600px', margin: '0 auto', padding: '32px clamp(20px, 4vw, 56px)' },
  hero: { paddingBottom: tokens.spacingVerticalXXL },
  eyebrow: { color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase100, fontWeight: tokens.fontWeightSemibold, letterSpacing: '0.12em' },
  intro: { maxWidth: '760px', color: tokens.colorNeutralForeground2, lineHeight: tokens.lineHeightBase300 },
  grid4: { display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: tokens.spacingHorizontalM, '@media (max-width: 1000px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }, '@media (max-width: 560px)': { gridTemplateColumns: '1fr' } },
  grid3: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: tokens.spacingHorizontalM, '@media (max-width: 850px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }, '@media (max-width: 560px)': { gridTemplateColumns: '1fr' } },
  card: { minHeight: '150px' },
  cardCopy: { color: tokens.colorNeutralForeground2, lineHeight: tokens.lineHeightBase300, marginTop: tokens.spacingVerticalS },
  sectionTitle: { marginTop: tokens.spacingVerticalXXL, marginBottom: tokens.spacingVerticalM },
  footer: { color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase200, borderTop: `1px solid ${tokens.colorNeutralStroke2}`, marginTop: tokens.spacingVerticalXXL, paddingTop: tokens.spacingVerticalL },
  tableWrap: { overflowX: 'auto' },
});

const pageCopy: Record<PageKey, { eyebrow: string; title: string; intro: string }> = {
  'marketing-forums': { eyebrow: '01 / MARKETING CHANNELS', title: '改装论坛', intro: '全球汽车改装与性能车论坛渠道库，支持市场筛选、车型定位与轮毂适配内容营销。' },
  overview: { eyebrow: '01 / POSITIONING', title: '网站整体定位', intro: 'URANUS 是拥有自有轮毂工厂并经营自主轮毂品牌的专业制造商。网站面向全球市场，承担品牌展示、制造能力证明和商业询盘转化三项任务。' },
  architecture: { eyebrow: '02 / BUSINESS MODEL', title: '整体业务架构', intro: '一个 URANUS 主品牌、一个官方网站，四个清晰的业务板块。四个板块属于同一企业，不拆分为多个消费者品牌。' },
  products: { eyebrow: '03 / PRODUCT PORTFOLIO', title: '自有品牌产品矩阵', intro: 'WHEELS 公开产品目录只展示正式纳入 URANUS 品牌的自有产品。产品系列、制造工艺和产品结构采用独立分类维度。' },
  business: { eyebrow: '04 / CUSTOMER JOURNEYS', title: '四类业务流程', intro: '按照客户类型区分询盘入口和销售流程，首期以询价转化为主，不将在线购物车和支付设为必需功能。' },
  manufacturing: { eyebrow: '05 / FACTORY & CAPABILITY', title: '工厂与制造能力', intro: '通过真实工厂、工程设计、生产工艺和质量控制建立企业客户信任，不宣传未经核实的制造能力。' },
  separation: { eyebrow: '06 / BUSINESS BOUNDARIES', title: '品牌与商业业务隔离', intro: 'URANUS 自有品牌目录不等于企业全部制造和供应能力目录。产品来源、知识产权和公开许可必须明确。' },
};
const businessLines = [
  { key: 'BRAND', title: '自主品牌展示', desc: '展示 URANUS 自有品牌轮毂、产品系列、产品参数与适配信息。', tags: ['WHEELS', 'FITMENT', 'DEALERS'] },
  { key: 'MANUFACTURING', title: '制造商实力', desc: '展示自有工厂、生产工艺、工程设计、生产管理与质量控制能力。', tags: ['FACTORY', 'ENGINEERING', 'QUALITY'] },
  { key: 'OEM / ODM', title: '客户定制制造', desc: '承接海外轮毂品牌商、进口商及企业客户的定制制造项目。', tags: ['OEM', 'ODM', 'PRIVATE LABEL'] },
  { key: 'GLOBAL SUPPLY', title: '全球供应链', desc: '承接批发采购、供应链合作及企业采购需求，明确供应来源。', tags: ['WHOLESALE', 'SOURCING', 'SUPPLY'] },
];
const products = [['MONOBLOCK', '一体式锻造轮毂'], ['MULTI-PIECE', '两片式及三片式轮毂'], ['MOTORSPORT', '赛车及高性能轮毂'], ['CAST', '铸造轮毂']];
const workflows: Record<WorkflowKey, { title: string; customer: string; steps: string[] }> = {
  brand: { title: '品牌销售', customer: '全球批发商、经销商、改装店及个人买家', steps: ['产品浏览', '选择型号与适配', '提交询盘', '销售沟通', '报价成交'] },
  oem: { title: 'OEM / ODM', customer: '海外轮毂品牌商、企业客户及进口商', steps: ['制造能力了解', '提交项目需求', '技术评估', '报价打样', '批量生产'] },
  supply: { title: '全球供应链', customer: '有多品类轮毂采购需求的进口商及批发商', steps: ['了解供应能力', '提交采购需求', '供应资源匹配', '报价确认', '订单交付'] },
  custom: { title: '个人定制', customer: '海外个人消费者及汽车改装用户', steps: ['选择车辆', '选择产品系列', '提交配置需求', '适配核验', '报价沟通'] },
};

function App() {
  const styles = useStyles();
  const [active, setActive] = React.useState<PageKey>('marketing-forums');
  const [workflow, setWorkflow] = React.useState<WorkflowKey>('brand');
  const current = pageCopy[active];
  const renderPage = () => {
    if (active === 'marketing-forums') return <ForumsPage />;
    if (active === 'overview' || active === 'architecture') return <div className={styles.grid4}>{businessLines.map((line, index) => <Card key={line.key} className={styles.card} appearance="filled-alternative"><CardHeader header={<Text weight="semibold">{line.title}</Text>} description={<Caption1>{line.key}</Caption1>} action={<Badge appearance="filled" color={index === 0 ? 'brand' : 'informative'}>{String(index + 1).padStart(2, '0')}</Badge>} /><Body1 className={styles.cardCopy}>{line.desc}</Body1><div className="tag-row">{line.tags.map(tag => <Tag key={tag} size="small">{tag}</Tag>)}</div></Card>)}</div>;
    if (active === 'products') return <><div className={styles.grid4}>{products.map(([name, desc]) => <Card key={name} className={styles.card}><CardHeader header={<Title2>{name}</Title2>} description={desc} /><Badge color="success" appearance="tint">URANUS 自有品牌</Badge></Card>)}</div><Title2 className={styles.sectionTitle}>产品详情页标准字段</Title2><div className="tag-row">{['产品图片', '型号', '尺寸', '宽度', 'PCD', 'ET', '中心孔', '表面处理', '可选配置', '适配信息', '产品询价'].map(item => <Tag key={item}>{item}</Tag>)}</div></>;
    if (active === 'business') { const item = workflows[workflow]; return <><TabList selectedValue={workflow} onTabSelect={(_, data) => setWorkflow(data.value as WorkflowKey)}><Tab value="brand">品牌销售</Tab><Tab value="oem">OEM / ODM</Tab><Tab value="supply">全球供应链</Tab><Tab value="custom">个人定制</Tab></TabList><Title2 className={styles.sectionTitle}>{item.title}</Title2><Body1>目标客户：{item.customer}</Body1><div className={styles.grid3 + ' workflow-grid'}>{item.steps.map((step, index) => <Card key={step}><CardHeader header={<Badge appearance="tint" color="brand">{String(index + 1).padStart(2, '0')}</Badge>} description={step} /></Card>)}</div></>; }
    if (active === 'manufacturing') { const items = [['Factory', '工厂介绍、厂房、生产规模与生产线'], ['Engineering', '产品研发、设计、工程与客户定制能力'], ['Forging', '锻造生产工艺与制造流程'], ['Casting', '铸造生产工艺与制造流程'], ['CNC Machining', '精密加工、尺寸控制与表面细节'], ['Quality Control', '质量检测、过程控制与出厂检验']]; return <div className={styles.grid3}>{items.map(([name, desc]) => <Card key={name}><CardHeader header={<Title2>{name}</Title2>} description={desc} /></Card>)}</div>; }
    return <div className={styles.tableWrap}><Table aria-label="业务资料隔离规则"><TableHeader><TableRow><TableHeaderCell>业务内容</TableHeaderCell><TableHeaderCell>品牌目录</TableHeaderCell><TableHeaderCell>管理原则</TableHeaderCell></TableRow></TableHeader><TableBody>{[['URANUS 自有品牌产品', '允许', '完成品牌审核后公开展示'], ['OEM 客户专属产品', '禁止', '未经授权不公开'], ['ODM 客户专属产品', '禁止', '按合同及知识产权约定管理'], ['合作工厂产品', '禁止', '通过 Global Supply 独立承接'], ['第三方品牌产品', '禁止', '明确品牌归属及转售授权']].map(([name, status, rule]) => <TableRow key={name}><TableCell>{name}</TableCell><TableCell><Badge color={status === '允许' ? 'success' : 'danger'} appearance="tint">{status}</Badge></TableCell><TableCell>{rule}</TableCell></TableRow>)}</TableBody></Table></div>;
  };
  const navItems: { key: PageKey; label: string; icon: React.ReactElement }[] = [
    { key: 'overview', label: '整体定位', icon: <Home24Regular /> }, { key: 'architecture', label: '业务架构', icon: <AppsList24Regular /> },
    { key: 'products', label: '产品矩阵', icon: <Globe24Regular /> }, { key: 'business', label: '业务流程', icon: <People24Regular /> },
    { key: 'manufacturing', label: '制造能力', icon: <Building24Regular /> }, { key: 'separation', label: '业务隔离', icon: <Document24Regular /> },
  ];
  return <div className={styles.app}>
    <header className={styles.header}><Text className={styles.brand}>URANUS</Text><Badge appearance="outline" color="informative">STRATEGY WORKSPACE</Badge><Text className={styles.headerMeta}>MICROSOFT FLUENT UI · V1.1</Text></header>
    <div className={styles.layout}><aside className={styles.sidebar}><Caption1 className="sidebar-kicker">WORKSPACE NAVIGATION</Caption1><Nav className="uranus-sidebar-nav" selectedValue={active} onNavItemSelect={(_, data) => setActive(data.value as PageKey)} aria-label="主导航">
        <NavCategory value="marketing"><NavCategoryItem icon={<Globe24Regular />}>营销途径</NavCategoryItem><NavSubItemGroup><NavSubItem value="marketing-forums">改装论坛</NavSubItem></NavSubItemGroup></NavCategory>
        <NavCategory value="workspace"><NavCategoryItem icon={<AppsList24Regular />}>企业资料</NavCategoryItem><NavSubItemGroup>{navItems.map(item => <NavSubItem key={item.key} value={item.key}>{item.label}</NavSubItem>)}</NavSubItemGroup></NavCategory>
      </Nav></aside>
      <main className={styles.main}><section className={styles.hero}><Caption1 className={styles.eyebrow}>{current.eyebrow}</Caption1><Title1>{current.title}</Title1><Body1 className={styles.intro}>{current.intro}</Body1>{active !== 'marketing-forums' && <div className="action-row"><Button appearance="primary" icon={<ArrowUpRight24Regular />} onClick={() => setActive('business')}>查看业务流程</Button><Button appearance="secondary" onClick={() => setActive('products')}>浏览产品矩阵</Button></div>}</section>
        <Divider />{renderPage()}
        <footer className={styles.footer}>URANUS · GLOBAL WHEEL BUSINESS · FLUENT UI REACT V9 · ARCHITECTURE BASELINE V1.1</footer>
      </main>
    </div>
  </div>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><FluentProvider theme={webLightTheme}><App /></FluentProvider></React.StrictMode>);
