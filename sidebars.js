const sidebars = {
  playbookSidebar: [
    {type: 'doc', id: 'index', label: 'Playbook Overview'},
    {type: 'category', label: '01 · Strategy & Market', link: {type: 'doc', id: 'strategy/index'}, items: ['strategy/market-research','strategy/business-lines']},
    {type: 'category', label: '02 · Website Growth', link: {type: 'doc', id: 'website/index'}, items: ['website/seo-conversion']},
    {type: 'category', label: '03 · Social Media', link: {type: 'doc', id: 'social/index'}, items: ['social/content-operations']},
    {type: 'category', label: '04 · Lead Generation', link: {type: 'doc', id: 'lead-generation/index'}, items: ['lead-generation/channel-system']},
    {type: 'category', label: '05 · Lead Qualification', link: {type: 'doc', id: 'lead-qualification/index'}, items: ['lead-qualification/qualification-standard']},
    {type: 'category', label: '06 · Sales Operations', link: {type: 'doc', id: 'sales/index'}, items: ['sales/outreach-follow-up']},
    {type: 'category', label: '07 · Customer Management', link: {type: 'doc', id: 'customer-management/index'}, items: ['customer-management/account-lifecycle']},
    {type: 'category', label: '08 · SOP & Training', link: {type: 'doc', id: 'sop/index'}, items: ['sop/document-standard']},
    {type: 'category', label: '09 · Performance & Review', link: {type: 'doc', id: 'performance/index'}, items: ['performance/metrics-review']},
  ],
};
module.exports = sidebars;
