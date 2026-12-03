# URANUS 文档系统 — 前期准备与技术基线

> 版本：V0.1  
> 日期：2026-12-03  
> 阶段：Pre-development / 前期准备  
> 项目仓库：JackyCheungCode/Uranus-Plan  
> Cloudflare Pages：uranus-plan

---

## 1. 项目目标与边界

本项目从“网站架构规划展示页”调整为 **URANUS 文档系统（Documentation System）**。系统的核心不是营销官网，而是把 URANUS 的业务规划、产品资料、制造资料、项目文件、流程规范和运营知识组织成可检索、可维护、可追溯的文档资产。

首期目标：

1. 建立统一的文档入口、分类目录和导航体系。
2. 支持 Markdown / MDX 文档阅读，统一排版与代码、表格、图片、附件展示。
3. 提供全文搜索、标签、文档状态、更新时间、版本信息。
4. 支持桌面端与移动端，重点优化长文档阅读体验。
5. 先建立稳定的信息架构和权限边界，再开发编辑、审批等复杂功能。

首期不默认包含：多人实时协同编辑、复杂工作流、在线 Office 编辑器、公开用户注册、评论社区。若后续确认需要，再纳入迭代。

## 2. UI 设计系统：Microsoft Fluent UI

### 2.1 技术选择

采用 **Fluent UI React v9（Fluent 2）**，不采用 Fluent UI React v8，也不继续沿用当前页面的 Carbon 样式。

核心依赖：

- `@fluentui/react-components`
- `@fluentui/react-icons`
- `@fluentui/react-theme`（仅在确有需要时引入，优先使用组件包提供的主题能力）

应用根节点统一使用 `FluentProvider`，以 Fluent 2 Design Tokens 管理颜色、字体、间距、圆角、阴影和交互状态。避免在各页面散落硬编码样式。

### 2.2 设计原则

- 以文档可读性为第一优先级，不做营销型大 Banner。
- 采用清晰的三段式信息架构：全局顶栏、左侧文档导航、右侧阅读内容。
- 长文档提供目录锚点、阅读进度/当前位置提示和返回顶部能力。
- 列表与搜索结果突出标题、摘要、分类、状态、更新时间。
- 交互控件使用 Fluent UI 组件，不自行重复造 Button、Tab、Dialog、Menu、Tooltip、Input 等基础控件。
- 自定义样式只用于文档排版、布局和品牌化，不覆盖 Fluent UI 的基础交互行为。
- 满足键盘操作、焦点可见、语义化结构和合理色彩对比。

### 2.3 初步页面布局

1. **Global Header**：URANUS 文档系统标识、全局搜索、主题切换、用户入口。
2. **Left Navigation**：文档空间/分类树、展开折叠、当前页面状态。
3. **Main Reader**：标题、摘要、元信息、正文、附件、版本记录。
4. **Right Table of Contents**：当前文档 H2/H3 目录，窄屏时收纳。
5. **Search Experience**：搜索框、关键词高亮、分类与标签筛选、空结果提示。

## 3. 文档信息架构

建议采用“文档空间 → 分类 → 文档”的三级结构。

### 3.1 首期文档空间

| 文档空间 | 内容范围 | 默认访问级别 |
|---|---|---|
| 00 — Company & Strategy | 公司资料、经营战略、年度规划 | Internal |
| 01 — Brand | URANUS 品牌定位、品牌规范、自有品牌资料 | Internal |
| 02 — Products | 产品系列、SKU、技术参数、适配资料 | Internal |
| 03 — Manufacturing | 工厂、工艺、设备、生产、质量控制 | Internal |
| 04 — OEM & ODM | OEM/ODM 项目流程、客户需求模板、工程规范 | Restricted |
| 05 — Global Supply | 供应链流程、供应商管理、采购规范 | Restricted |
| 06 — Sales & Marketing | 获客、销售流程、报价规范、市场资料 | Internal |
| 07 — Operations & SOP | 工作流程、岗位职责、检查清单、SOP | Internal |
| 08 — Templates & Resources | 表格模板、合同模板、图片、附件、参考资料 | Internal |
| 09 — Archive | 已废止或归档文档 | 按原权限继承 |

上述分类为初始建议，可在内容盘点阶段调整；不能因为建立统一文档系统而合并原本需要隔离的商业资料。

### 3.2 文档类型

- Strategy：战略与规划
- Specification：产品/技术规格
- Process：业务流程
- SOP：标准作业程序
- Policy：制度与政策
- Report：报告与复盘
- Template：模板
- Reference：参考资料
- Meeting Note：会议纪要

### 3.3 文档元数据

每份文档至少维护：

- title：标题
- slug：唯一标识
- space / category：所属空间与分类
- summary：摘要
- tags：标签
- document_type：文档类型
- status：Draft / In Review / Approved / Archived
- access_level：Public / Internal / Restricted
- owner：负责人
- created_at / updated_at：创建与更新时间
- version：版本号
- source：来源及原始文件标识（如适用）

## 4. 内容管理策略

### 4.1 首期采用 Markdown / MDX 优先

文档正文优先使用 Markdown，确需交互示例或 React 内容时再使用 MDX。文档与界面组件分离，避免把内容直接写进页面 JSX。

推荐目录约定：

```text
content/
  company/
  brand/
  products/
  manufacturing/
  oem-odm/
  global-supply/
  sales-marketing/
  operations/
  templates/
  archive/
public/
  assets/
src/
  app/
  components/
  features/
  content/
  lib/
  styles/
```

文档正文和元数据分离管理；图片、PDF 等附件使用稳定路径，并在文档中引用。文件名使用英文小写与连字符，文档内容可使用中文或英文。

### 4.2 版本与审核

- Git 提交记录作为首期内容变更历史。
- 文档状态与版本号必须可见。
- Draft 不应被误认为正式制度。
- Approved 文档的修改应保留 Git 历史，并更新版本号和更新时间。
- Archive 文档保留检索入口，但明确标记已归档，不作为当前执行依据。

### 4.3 搜索

首期优先采用构建时生成的本地全文搜索索引，支持标题、摘要、正文、标签检索。先确保中文与英文混合检索效果，再决定是否引入独立搜索服务。

搜索结果必须受访问权限过滤；不能先向浏览器下发所有受限文档，再仅靠前端隐藏。

## 5. 技术架构建议

### 5.1 首期建议架构

| 层级 | 建议技术 | 用途 |
|---|---|---|
| Frontend | React + TypeScript + Vite | 文档系统前端 |
| UI | Fluent UI React v9 | 统一组件与交互 |
| Content | Markdown / MDX | 文档内容 |
| Search | Build-time full-text index | 首期全文搜索 |
| Hosting | Cloudflare Pages | 静态站点部署 |
| Source Control | GitHub | 代码、文档和版本历史 |

采用静态优先架构，控制首期复杂度。Cloudflare Pages 负责页面托管，不将它当作数据库或文件管理系统。

### 5.2 后续可扩展能力

当明确需要网页端编辑、审批、用户权限、上传附件或审计日志后，再评估：

- Cloudflare Workers：服务端 API。
- Cloudflare D1：文档元数据、用户角色、审批状态、审计记录。
- Cloudflare R2：PDF、图片、Office 文件等二进制附件。
- Cloudflare Access 或受控身份认证：内部文档访问保护。

不要在尚未确认编辑协作需求前，提前引入完整 CMS、复杂数据库或多服务架构。

## 6. 权限与业务资料隔离

文档系统必须延续 URANUS 业务隔离原则。

### 6.1 访问级别

- Public：允许公开访问的品牌/产品/企业资料。
- Internal：公司内部通用资料。
- Restricted：限定业务团队或授权成员访问。
- Confidential：客户项目、报价、合同、供应商成本等高度敏感资料。

### 6.2 业务域隔离

- Brand Domain：URANUS 自有品牌产品与公开品牌资产。
- OEM / ODM Domain：客户图纸、规格、项目文件、报价与合同。
- Supply Domain：供应商资料、外协产品、采购成本与供应报价。

权限控制必须在服务端或构建发布阶段生效。仅使用 CSS 隐藏导航、前端路由守卫或搜索结果过滤，不能构成安全边界。

首期如仅部署静态站点，只能发布 Public 内容；Internal / Restricted / Confidential 内容不得仅靠“隐藏链接”保护。内部文档上线前必须先确定可靠的访问控制方式。

## 7. 首期功能范围（MVP）

### P0 — 必须完成

- Fluent UI React v9 基础工程与主题配置
- 文档系统主框架与响应式布局
- 文档空间/分类导航
- 文档列表与文档阅读页
- Markdown 渲染（标题、目录、表格、代码、引用、图片、链接）
- 全文搜索与结果高亮
- 文档元数据（状态、版本、更新时间、标签）
- 404、空状态、加载与错误状态
- 基础 SEO、站点图标、页面标题
- 构建检查与生产部署验证

### P1 — 第一轮增强

- 标签筛选与分类筛选
- 最近更新、最近阅读
- 文档收藏
- 目录折叠与阅读体验优化
- 附件预览/下载
- 文档关联与“相关文档”
- 深色模式

### P2 — 需进一步确认后开发

- 在线编辑器
- 用户与角色管理
- 审核/发布工作流
- 评论与协作
- 操作审计
- 文档导入与批量迁移
- 外部客户/经销商独立知识门户

## 8. 建议页面清单

| 页面 | 路径建议 | 说明 |
|---|---|---|
| 文档首页 | / | 最近更新、空间入口、搜索 |
| 全部文档 | /docs | 全量可访问文档列表 |
| 文档空间 | /spaces/:space | 空间首页与分类 |
| 分类页 | /categories/:category | 分类下文档列表 |
| 文档阅读页 | /docs/:slug | 正文、目录、元数据 |
| 搜索页 | /search?q= | 搜索结果 |
| 标签页 | /tags/:tag | 标签关联文档 |
| 归档页 | /archive | 已归档文档 |
| 系统说明 | /about | 使用说明与版本信息 |

## 9. 开发阶段与交付顺序

1. **阶段 A — 内容盘点**：整理现有规划文件、确认文档空间、识别敏感级别与内容负责人。
2. **阶段 B — 工程底座**：建立 React + TypeScript + Vite，安装 Fluent UI React v9，配置主题、路由、Markdown 渲染和构建流程。
3. **阶段 C — 文档体验**：完成主框架、导航、阅读页、目录、搜索、标签和元数据。
4. **阶段 D — 内容迁移**：将现有 URANUS 架构规划整理为正式文档，验证目录、链接、图片和搜索。
5. **阶段 E — 测试验收**：桌面/手机、键盘可访问性、搜索、权限边界、404、构建与部署。
6. **阶段 F — 生产发布**：先发布经过审核且允许公开的内容；受限文档在访问控制验证通过后再上线。

## 10. 当前仓库与部署注意事项

- 当前仓库：`JackyCheungCode/Uranus-Plan`。
- 当前 Pages 项目：`uranus-plan`。
- 当前仓库已有 `index.html`，其视觉体系是 Carbon 风格的静态 HTML 页面；它不是 Fluent UI React 工程。
- 本次技术方向变更后，后续应以 React + TypeScript + Vite + Fluent UI React v9 重建前端，不应在旧 Carbon 页面上叠加 Fluent UI。
- 之前 Cloudflare Pages 的 Git 集成曾返回安装错误（HTTP 401 / Error 8000011），当前发布方式是 Direct Upload。仓库提交不代表 Pages 会自动部署。
- 开发阶段应先修复并验证 Git 集成，或建立可重复的 Direct Upload 构建发布流程；每次生产发布必须验证实际页面 HTTP 响应及核心资源，而不能只看部署 API 的 success 状态。

## 11. 前期准备验收清单

- [ ] 文档系统目标和首期边界确认
- [ ] 文档空间与分类确认
- [ ] Public / Internal / Restricted / Confidential 内容分级确认
- [ ] Fluent UI React v9 确认为唯一 UI 组件体系
- [ ] React + TypeScript + Vite 工程方案确认
- [ ] Markdown / MDX 内容方案确认
- [ ] 首期搜索范围与中英文检索要求确认
- [ ] 首期是否需要登录/编辑/审批确认
- [ ] GitHub 与 Cloudflare Pages 发布链路验证
- [ ] 现有文件盘点与首批文档迁移清单建立

---

## 参考资料

- Fluent 2 — Develop: https://fluent2.microsoft.design/get-started/develop/
- Fluent UI React v9 Docs: https://react.fluentui.dev/
- Microsoft Fluent UI GitHub: https://github.com/microsoft/fluentui
- Fluent UI React Components: https://www.npmjs.com/package/@fluentui/react-components

本文件是前期技术与产品准备基线，不代表已开始开发或已完成生产部署。
