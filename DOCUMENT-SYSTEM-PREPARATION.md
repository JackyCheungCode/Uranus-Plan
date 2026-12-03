# URANUS 文档系统 — 前期准备与技术基线

> 版本：V0.3  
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

---

# V0.2 决策补充：内部只读文档系统

> 本节根据项目负责人于 2026-12-03 确认的要求制定。若与前文存在冲突，以本节为准。

## 12. 已确认的产品决策

| 决策项 | 确认结果 |
|---|---|
| 系统访问范围 | 企业内部系统，不对公众开放 |
| 首期内容管理 | 只读：阅读、搜索、分类、版本追踪 |
| 首期身份认证 | 必须登录；仅允许管理员授权的企业成员 |
| 首期内容来源 | GitHub 仓库中的 Markdown / MDX 文档 |
| 首期编辑方式 | 通过 Git 提交、代码审查和合并更新文档 |
| 首期发布方式 | 构建后部署到受 Cloudflare Access 保护的 Cloudflare Pages |
| 匿名访问 | 禁止 |
| 在线编辑、上传、审批 | 不纳入 MVP |

**重要：** “内部系统”不是把页面做成不公开链接。所有 HTML、JS、CSS、搜索索引、Markdown 内容和附件都必须在访问控制保护范围内。不能把私有文档内容打包到公开静态资源、公开对象存储或公开搜索索引中。

## 13. 修订后的首期技术架构

采用静态优先、身份认证前置的架构：

| 层级 | 首期技术 | 责任 |
|---|---|---|
| Web 应用 | React + TypeScript + Vite | 文档 UI 与路由 |
| 组件系统 | Fluent UI React v9 / Fluent 2 | 所有基础交互组件与主题 |
| 文档内容 | Markdown；必要时 MDX | 文档正文和元数据 |
| 文档构建 | 构建时读取仓库内容并生成页面/索引 | 只把授权发布的内部文档编入构建产物 |
| 搜索 | 构建时生成本地全文索引 | 在已认证的站点内进行中英文检索 |
| 托管 | Cloudflare Pages | 静态资源分发 |
| 身份与访问控制 | Cloudflare Zero Trust Access | 在请求到达站点前完成身份验证与授权 |
| 版本追踪 | GitHub commits / tags | 内容差异、历史版本、回滚 |
| CI/CD | GitHub Actions 或已验证的 Pages Git 集成 | 检查、构建、部署 |

首期不引入数据库、CMS、Workers API、D1 或 R2。只读文档的元数据可以随文档保存在 Git 中；附件先作为仓库受控内容构建并随站点部署。待文档数量、附件体积或动态查询需求达到实际瓶颈，再评估独立存储。

## 14. 身份认证与访问策略

### 14.1 Cloudflare Access 是首期强制安全边界

生产站点必须由 Cloudflare Access 保护。推荐先创建 Self-hosted Access Application，并采用明确的 Allow 策略：

- 只允许管理员指定的企业邮箱地址或企业身份提供商中的授权用户组。
- 未登录用户必须进入身份验证流程。
- 已登录但不在允许名单/用户组中的人员必须被拒绝。
- 不设置面向 Everyone 的 Allow 规则。
- 管理员账号启用多因素认证（如所选身份提供商支持）。

身份提供商按实际企业账户选择：如果已有 Microsoft Entra ID 或 Google Workspace，优先接入现有企业身份；若尚无统一身份平台，首期可使用 Cloudflare Access Email One-Time PIN，并通过精确邮箱 Allow 列表限制成员。不得自行假设企业邮箱域名。

### 14.2 必须覆盖所有可访问主机名

Cloudflare Pages 的不同访问地址可能由不同 Access 配置覆盖。上线前逐一盘点并验证：

1. 生产项目域名：`uranus-plan.pages.dev`。
2. 如配置自定义域名：该自定义域名也必须单独建立并验证 Access 应用/策略。
3. Pages 预览部署域名：启用 Pages Preview Deployments Access Policy。
4. 项目 `pages.dev` 主域名与预览部署策略不能想当然视为同一策略；必须按 Cloudflare 当前文档完成两类主机名的保护。
5. 分支别名、哈希预览 URL、历史部署 URL 都要纳入验证范围；未能保护的预览功能应关闭或禁止部署敏感内容。

Cloudflare 文档明确指出，Pages 预览部署策略默认不自动保护项目主 `pages.dev` 域名或自定义域名；保护 `*.pages.dev` 主域名还需要单独配置 Access 应用。若存在自定义域名，也必须为它建立对应 Access 策略。参考：
- https://developers.cloudflare.com/pages/configuration/preview-deployments/
- https://developers.cloudflare.com/pages/platform/known-issues/

**发布阻断条件：** 只要存在一个可绕过 Access 的生产、预览、分支或历史部署 URL，就不得把内部文档部署到该环境。

### 14.3 安全实现要求

- Access 在边缘入口进行身份验证；前端路由守卫只用于用户体验，不作为安全措施。
- 所有文档内容、搜索索引、图片、附件和下载路径均须由受保护主机名提供。
- 禁止把私有文档同步到公开 CDN、公开 Git 仓库或公开 R2 bucket。
- 不把隐藏导航、随机 URL、robots.txt 或 noindex 当作访问控制。
- 搜索索引只包含该内部系统允许访问的文档；未来若引入多团队权限，必须在服务端/构建发布阶段按权限分区，不能仅靠前端过滤。
- 不在客户端 bundle、源映射、公开日志或分析事件中写入 Access 密钥、API Token、客户机密或供应商成本。
- GitHub 仓库访问权限应限制为项目成员；启用 MFA，并保护 main 分支。
- 生产构建只从受保护的生产分支发布；预览环境不得包含未受保护的内部资料。

## 15. 首期只读功能清单（MVP）

### P0 — 必须完成

1. Fluent UI React v9 应用框架、主题和响应式布局。
2. Cloudflare Access 登录与授权验证。
3. 内部文档首页及文档空间导航。
4. 文档列表、分类页、阅读页。
5. Markdown 渲染：标题、目录、表格、代码、引用、图片和链接。
6. 中英文全文搜索、关键词高亮、分类/标签筛选。
7. 文档元数据：状态、负责人、版本号、更新时间、来源。
8. Git 变更历史入口或文档版本记录视图。
9. 404、无搜索结果、无权限、加载失败等状态。
10. 桌面端与移动端适配、键盘可访问性。
11. 生产与预览环境访问控制测试。
12. 构建检查、部署后 HTTP 与认证行为验收。

### 明确不做

- 网页端创建/编辑文档。
- 在线上传文件。
- 用户自助注册。
- 评论、协同编辑。
- 审批流和发布工作台。
- 对外客户门户。
- 首期数据库与复杂 CMS。

### 文档更新流程

`编辑 Markdown → Git 提交 → Pull Request / Review → 合并到 main → CI 检查与构建 → 部署 → 访问验证`

GitHub 是首期内容变更的唯一事实来源。生产站点只展示合并并通过构建检查的文档版本。

## 16. 建议的仓库结构

```text
Uranus-Plan/
├── content/
│   ├── company/
│   ├── brand/
│   ├── products/
│   ├── manufacturing/
│   ├── oem-odm/
│   ├── global-supply/
│   ├── sales-marketing/
│   ├── operations/
│   ├── templates/
│   └── archive/
├── public/
│   └── assets/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   ├── auth/
│   │   ├── navigation/
│   │   ├── documents/
│   │   └── search/
│   ├── lib/
│   └── styles/
├── scripts/
├── .github/
│   └── workflows/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

说明：Cloudflare Access 在边缘保护站点；`src/features/auth` 中的客户端状态只负责显示登录用户信息或处理界面，不承担授权判定。若未来需要按文档/团队进行细粒度授权，应先引入受保护的服务端 API，再设计数据层。

## 17. 生产部署与验收标准

生产发布必须同时通过以下检查：

| 检查项 | 通过标准 |
|---|---|
| 未登录访问生产域名 | 被 Access 拦截并要求认证，不得返回文档正文 |
| 授权成员访问 | 登录后可正常加载首页、文档、搜索和附件 |
| 未授权成员访问 | 被拒绝，不得读取静态文件或搜索索引 |
| 直接访问文档 URL | 与首页具有相同访问保护 |
| 直接访问附件 URL | 与文档具有相同访问保护 |
| 预览/分支/历史部署 URL | 均受保护，或确认已禁用 |
| 搜索 | 不返回未发布或不允许访问的文档 |
| Git 版本 | 页面显示的版本/更新时间与生产 commit 一致 |
| 部署结果 | 检查实际页面与资源 HTTP 响应，不以 API 的 deployment success 单独判定 |
| 回滚 | 能通过 Git revert 或指定已知稳定 commit 恢复 |

特别说明：HTTP 200 不能单独作为私有站点验收标准。必须同时验证未登录请求被拦截、授权用户可访问、未授权用户不可访问。

## 18. 前期准备待办（按执行顺序）

- [x] 确认企业内部访问范围。
- [x] 确认首期只读、搜索和版本管理。
- [x] 确认 Fluent UI React v9。
- [x] 确认 React + TypeScript + Vite。
- [ ] 确认企业身份提供商：Microsoft Entra ID / Google Workspace / Email OTP。
- [ ] 收集首批授权成员邮箱或企业用户组。
- [ ] 确认是否已有企业自定义域名；若有，指定内部文档系统域名。
- [ ] 配置 Cloudflare Access 生产域名策略。
- [ ] 配置并验证 Pages 主域名、预览域名及自定义域名保护。
- [ ] 盘点现有文档并标注 Internal / Restricted / Confidential。
- [ ] 确认首批文档空间、负责人和迁移优先级。
- [ ] 建立 React + Vite + Fluent UI 工程。
- [ ] 建立 Markdown 解析、元数据校验和全文索引构建。
- [ ] 建立 CI 构建、部署和安全验收流程。

## 19. 当前阶段结论

当前阶段只完成了产品边界、技术方案和安全架构准备。尚未配置 Cloudflare Access、身份提供商、成员名单或新的 React 工程。现有 `uranus-plan.pages.dev` 不能在完成访问保护和未授权访问测试之前被视为内部文档系统生产环境。

下一阶段应先完成身份提供商与授权成员信息确认，然后配置并验证 Cloudflare Access；之后再搭建 Fluent UI 工程与只读文档 MVP。


---

# V0.3 决策补充：Cloudflare Access 邮件验证码认证

> 身份认证方式已确认：普通企业邮箱 + Cloudflare Access One-time PIN（OTP）。本节为当前认证与部署配置基线。

## 20. 身份认证决策

采用 Cloudflare Access 内置 **One-time PIN（邮件一次性验证码）**。员工访问内部文档站点时，输入已获授权的邮箱地址，Cloudflare 向该邮箱发送一次性验证码；验证通过后才允许访问站点。

认证流程：

`打开内部文档站点 → 输入授权邮箱 → 接收 Cloudflare OTP → 输入验证码 → Access 校验 Allow Policy → 进入文档系统`

已确认的 OTP 行为：

- OTP 为单次使用验证码。
- 验证码在请求后 10 分钟过期。
- 请求新验证码会使之前的验证码失效。
- 只有符合 Access Allow Policy 的邮箱才会收到有效验证码。
- 未获授权的邮箱不会收到验证码；登录页仍可能显示通用的“已发送”提示，以避免泄露成员名单。
- 邮件安全网关若自动扫描/打开验证码邮件，可能提前消耗验证码。

参考：https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/

## 21. 授权成员管理策略

### 21.1 首期采用精确邮箱白名单

当前尚未提供企业邮箱域名，也未确认所有同域邮箱是否都应拥有访问权。因此首期必须使用 **逐个邮箱地址授权**，不使用整个邮箱域名放行。

Access Allow Policy 的规则结构：

| 规则 | 配置 |
|---|---|
| Action | Allow |
| Include | Email = 管理员逐一批准的具体邮箱地址 |
| Require | Login Method = One-time PIN |
| Exclude | 离职、停用或临时撤销访问的邮箱地址（需要时） |

逻辑应为：

`(邮箱地址属于授权名单) AND (认证方式为 One-time PIN)`

关键配置约束：

- 不得把 `Everyone` 作为 Include。
- 不得只把 `Login Methods = One-time PIN` 放入 Include；这会允许任何能使用 OTP 的邮箱匹配策略。
- 不得把企业邮箱域名直接作为 Include，除非管理员明确批准该域名下所有邮箱都可访问。
- 邮箱地址必须由管理员核实后录入；员工自行输入邮箱不构成授权。
- 首期不使用 IdP Group / SCIM，因为当前未接入企业身份提供商。

### 21.2 成员生命周期

| 场景 | 管理动作 |
|---|---|
| 新员工入职 | 管理员核实邮箱并加入 Allow Policy |
| 邮箱变更 | 先添加并测试新邮箱，再移除旧邮箱 |
| 员工离职 | 立即从 Allow Policy 删除邮箱，并撤销该应用现有 Access token |
| 临时外部协作 | 默认不授权；确需访问时单独批准具体邮箱，结束后撤销 |
| 管理员变更 | 至少保留两名经过授权的系统管理员，避免唯一管理员失联 |

建议建立一份不存放于公开仓库的成员授权台账，记录：邮箱、成员身份、授权人、授权日期、状态、撤销日期。该台账不应提交到公开 Git 仓库或前端构建目录。

### 21.3 OTP 邮件投递

如企业邮件安全网关会拦截、限流或扫描验证码邮件，应将以下发件信息加入允许名单：

- 发件域名：`notify.cloudflare.com`
- 发件地址：`noreply@notify.cloudflare.com`
- Cloudflare 文档列出的邮件发送 IP：
  - `104.30.16.2`
  - `104.30.16.3`
  - `104.30.16.4`
  - `104.30.16.5`
  - `104.30.16.6`
  - `104.30.16.7`

如出现验证码已使用但用户尚未输入的情况，先排查邮件安全产品的链接扫描；必要时允许上述发件地址/域名免于自动链接检查。IP 列表以 Cloudflare 当前文档为准。

## 22. Cloudflare Access 配置步骤

### 22.1 当前账户状态检查结果

已对项目使用的 Cloudflare 账户执行只读检查。Cloudflare Access API 返回：

`access.api.error.not_enabled: Access is not enabled. Visit the Access dashboard and click Enable Access.`

因此，**当前账户的 Access 尚未启用**。尚未创建 OTP Identity Provider、Access Application 或 Allow Policy；本次没有对账户进行任何写入操作。

### 22.2 启用 Zero Trust / Access

由账户管理员在 Cloudflare Dashboard 操作：

1. 登录 Cloudflare Dashboard，选择 URANUS 项目所在账户。
2. 进入 Zero Trust / Cloudflare One 控制台。
3. 按界面提示启用 Zero Trust / Access，并完成组织初始化。
4. 如系统要求设置 Zero Trust team name / team domain，选择一个可长期使用、便于内部管理的名称。
5. 确认管理员账号可以进入 Zero Trust 控制台。

注意：启用 Access 是账户级配置。完成后再继续添加身份提供商和应用，不要在未确认账户归属时创建重复组织。

### 22.3 添加 One-time PIN Identity Provider

在 Zero Trust 控制台：

1. 打开 `Integrations → Identity providers`。
2. 选择 `Add new identity provider`。
3. 选择 `One-time PIN`。
4. 保存并确认身份提供商列表中出现 One-time PIN。

对应 API 资源类型为 `onetimepin`，配置为空对象。不要把 OTP 邮件发件配置误认为企业 SMTP；Cloudflare 负责发送 OTP 邮件。

参考：https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/

### 22.4 创建内部文档站点 Access Application

在 `Access controls → Applications`：

1. 选择 `Create new application`。
2. 选择 `Self-hosted and private`。
3. 选择 `Add public hostname`。
4. 添加生产主机名 `uranus-plan.pages.dev`。
5. 选择已启用的 One-time PIN 登录方式。
6. 关联第 21 节定义的邮箱白名单 Allow Policy。
7. 确认没有 Bypass 或面向 Everyone 的 Allow 规则。
8. 保存应用。

Cloudflare Access 应用默认拒绝未匹配 Allow Policy 的请求。只有通过明确 Allow Policy 的用户才可访问。

参考：https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/

### 22.5 Pages 主域名与预览部署必须分别保护

Pages 预览部署默认公开，且预览部署保护设置不会自动保护项目的主 `pages.dev` 域名或自定义域名。

对 `uranus-plan` 项目必须分别完成：

- 生产项目主域名：`uranus-plan.pages.dev`
- 哈希预览部署域名：`<hash>.uranus-plan.pages.dev`
- 分支别名：如 `<branch>.uranus-plan.pages.dev`
- 如未来绑定自定义域名：每一个自定义域名都必须建立独立匹配的 Access 应用/策略。

Pages 项目设置中启用预览部署 Access Policy，并检查 Cloudflare 自动创建的预览应用。随后按 Cloudflare 当前 Pages Known Issues 文档，单独保护项目的 `*.pages.dev` 主域名；完成后再次检查预览策略仍然存在且有效。不要把“预览保护已启用”误认为主域名也已受保护。

官方说明：
- https://developers.cloudflare.com/pages/configuration/preview-deployments/
- https://developers.cloudflare.com/pages/platform/known-issues/

### 22.6 会话设置建议

首期采用 Cloudflare Access 会话管理，不自行在前端实现登录 Cookie 或密码认证。

- 初始 Session Duration 建议按一个工作日设置，并在试运行中评估便利性与风险。
- OTP 本身的 10 分钟有效期不等于应用会话有效期。
- 用户退出或会话过期后，需要重新通过 Access 认证。
- 离职或紧急撤销权限时，移除邮箱授权并撤销应用 token；不能仅依赖等待会话自然过期。

最终 Session Duration 应由管理员在 Access 应用设置中确认，并在验收记录中登记。

## 23. 重要安全边界

邮件 OTP 证明用户能够访问某个邮箱，不等同于企业级多因素认证，也不代表邮箱本身没有被盗用。首期采用 OTP 是在当前约束下的简化身份认证方案。

最低安全要求：

- 所有员工邮箱必须启用邮箱服务自身提供的 MFA（如可用）。
- 不允许多人共用一个登录邮箱。
- 管理员邮箱必须启用 MFA，并至少保留两名管理员。
- 对客户图纸、合同、报价、供应商成本等高度敏感资料，首期建议先不迁入；待身份安全、权限分层与审计机制进一步确认后再开放。
- Cloudflare Access 负责站点入口认证；它不会自动替代 GitHub 仓库权限管理。GitHub 仓库仍需单独限制访问。
- 静态站点中的文档、搜索索引和附件都属于可访问内容，必须统一通过 Access 保护；不能将文件放到公开 URL。
- 不把任何 API Token、验证码、用户名单或敏感业务数据写入前端代码、Git 仓库或浏览器存储。

## 24. 上线验收测试

| 测试场景 | 预期结果 |
|---|---|
| 未登录打开生产域名 | 显示 Access 登录页面，不返回文档内容 |
| 输入授权邮箱 | 收到 Cloudflare OTP |
| 输入正确且未过期验证码 | 进入文档系统 |
| 输入错误/过期验证码 | 拒绝登录 |
| 输入未授权邮箱 | 不获得有效验证码或访问权限 |
| 授权邮箱登录后直接打开 Markdown/附件 URL | 受同一 Access 策略保护 |
| 未授权邮箱直接请求文档/搜索索引/附件 | 被拒绝 |
| 打开哈希预览 URL | 先经过 Access 认证 |
| 打开分支别名 URL | 先经过 Access 认证 |
| 打开项目主 `pages.dev` 域名 | 先经过 Access 认证 |
| 移除成员授权并撤销 token | 后续访问被拒绝 |
| 邮件安全网关扫描 OTP | 不应提前消耗验证码；若发生则按邮件网关规则排查 |

验收时必须使用至少两个邮箱：一个授权测试邮箱和一个未授权测试邮箱。不能只用管理员账号验证“能登录”就宣布安全配置完成。

## 25. 当前实施状态与后续顺序

| 项目 | 状态 |
|---|---|
| 认证方式决策 | 已确认：Email OTP |
| Cloudflare Access 启用状态 | 未启用（API 检查确认） |
| OTP Identity Provider | 尚未创建 |
| 授权邮箱名单 | 尚未收集 |
| 生产 Access Application | 尚未创建 |
| 邮箱 Allow Policy | 尚未创建 |
| Pages 预览保护 | 尚未验证 |
| Pages 主域名保护 | 尚未验证 |
| 登录与拒绝测试 | 尚未执行 |

下一步按顺序实施：

1. 管理员在 Cloudflare Dashboard 启用 Zero Trust / Access。
2. 提供首批授权成员的具体邮箱地址。
3. 建立 OTP Identity Provider 与精确邮箱 Allow Policy。
4. 保护生产主域名、预览部署和所有别名。
5. 用授权邮箱和未授权邮箱完成端到端测试。
6. 安全验收通过后，才将内部文档构建并部署到 Pages。

本次更新只完善了方案并记录账户检查结果，没有启用 Access、没有更改生产站点，也没有创建或授权任何用户。
