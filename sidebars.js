const sidebars = {
  playbookSidebar: [
    {type: 'doc', id: 'index', label: '手册总览'},
    {type: 'category', label: '01｜战略与业务', link: {type: 'doc', id: 'strategy/index'}, items: ['strategy/market-research','strategy/business-lines','strategy/global-modification-forum-database']},
    {type: 'category', label: '02｜独立站与数字营销', link: {type: 'doc', id: 'website/index'}, items: ['website/seo-conversion','website/inquiry-handling']},
    {type: 'category', label: '03｜社交媒体运营', link: {type: 'doc', id: 'social/index'}, items: ['social/content-operations']},
    {type: 'category', label: '04｜市场开发与获客', link: {type: 'doc', id: 'lead-generation/index'}, items: ['lead-generation/channel-system','lead-generation/prospecting-sop']},
    {type: 'category', label: '05｜客户筛选与分级', link: {type: 'doc', id: 'lead-qualification/index'}, items: ['lead-qualification/qualification-standard']},
    {type: 'category', label: '06｜销售与商务流程', link: {type: 'doc', id: 'sales/index'}, items: ['sales/outreach-follow-up','sales/quotation-sop','sales/order-handover']},
    {type: 'category', label: '07｜客户生命周期管理', link: {type: 'doc', id: 'customer-management/index'}, items: ['customer-management/account-lifecycle']},
    {type: 'category', label: '08｜产品技术与质量', link: {type: 'doc', id: 'technical/index'}, items: ['technical/wheel-specifications','technical/fitment-verification','technical/manufacturing-quality']},
    {type: 'category', label: '09｜四大业务线专项 SOP', link: {type: 'doc', id: 'business-sop/index'}, items: ['business-sop/brand-channel','business-sop/oem-odm','business-sop/global-supply','business-sop/personal-customization']},
    {type: 'category', label: '10｜标准作业与团队培训', link: {type: 'doc', id: 'sop/index'}, items: ['sop/document-standard','sop/lead-response','sop/complaint-handling']},
    {type: 'category', label: '11｜绩效与经营复盘', link: {type: 'doc', id: 'performance/index'}, items: ['performance/metrics-review']},
  ],
};
module.exports = sidebars;
