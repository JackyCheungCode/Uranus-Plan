import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const modules = [
  ['01','战略与业务','明确四大业务线、目标市场、客户类型与商业边界。','/playbook/strategy'],
  ['02','独立站与数字营销','网站结构、搜索引擎、询盘入口与转化管理。','/playbook/website'],
  ['03','社交媒体运营','内容规划、产品展示、品牌信任与询盘引导。','/playbook/social'],
  ['04','市场开发与获客','目标客户名单、渠道开发、触达节奏与数据记录。','/playbook/lead-generation'],
  ['05','客户筛选与分级','客户真实性、业务匹配度、采购能力与优先级。','/playbook/lead-qualification'],
  ['06','销售与商务流程','需求澄清、报价、谈判、订单评审与交接。','/playbook/sales'],
  ['07','客户生命周期管理','客户建档、跟进、复购、风险与流失预警。','/playbook/customer-management'],
  ['08','产品技术与质量','轮毂参数、适配核验、制造工艺与质量控制。','/playbook/technical'],
  ['09','四大业务线专项 SOP','品牌、OEM/ODM、全球供应与个人定制的差异化流程。','/playbook/business-sop'],
  ['10','标准作业与团队培训','岗位职责、标准流程、异常处理与培训考核。','/playbook/sop'],
  ['11','绩效与经营复盘','获客效率、销售漏斗、订单质量与经营分析。','/playbook/performance'],
];
function ModuleCard({item}) {
  return <Link className="module-card" to={item[3]}>
    <span className="module-number">{item[0]} / 业务模块</span>
    <h3>{item[1]}</h3><p>{item[2]}</p>
    <span className="module-arrow">进入模块 ↗</span>
  </Link>;
}
export default function Home() {
  return <Layout title="轮毂业务运营手册" description="URANUS 轮毂行业专业知识与外贸标准作业体系">
    <header className="hero-uranus"><div className="hero-inner">
      <div className="hero-kicker">URANUS · 全球轮毂业务</div>
      <h1>轮毂业务<br/>运营手册</h1>
      <p>面向轮毂品牌、定制制造、全球供应链与个人定制业务的专业知识库和执行标准。</p>
      <div className="hero-actions"><Link className="hero-primary" to="/playbook">开始使用手册</Link><Link className="hero-secondary" to="/playbook/technical">查看产品技术标准</Link></div>
    </div></header>
    <main>
      <section className="home-section"><div className="section-eyebrow">知识 · 流程 · 标准 · 复盘</div>
        <h2 className="section-heading">从市场开发到产品交付的完整业务体系</h2>
        <div className="module-grid">{modules.map(item=><ModuleCard key={item[0]} item={item}/>)}</div>
      </section>
      <section className="principle-band"><div className="home-section">
        <div className="section-eyebrow">执行原则</div><h2 className="section-heading">每项工作都有责任人、输入、步骤、输出和验收标准。</h2>
        <div className="principle-grid">
          <div><strong>行业专业</strong><span>围绕轮毂结构、尺寸、适配、工艺、质量与贸易流程建立标准。</span></div>
          <div><strong>业务分线</strong><span>四条业务线分别定义客户、价值主张、流程和风险控制点。</span></div>
          <div><strong>过程留痕</strong><span>询盘、技术确认、报价、订单评审和异常处理均形成记录。</span></div>
          <div><strong>持续迭代</strong><span>以真实订单数据、客户反馈和质量问题定期修订文件。</span></div>
        </div>
      </div></section>
    </main>
  </Layout>;
}
