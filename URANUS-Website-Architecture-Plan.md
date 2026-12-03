# URANUS 独立站整体架构规划

> 版本：V1.0  
> 日期：2026-12-03  
> 状态：架构基线

## 1. 网站定位

URANUS 是一家拥有自有轮毂工厂的专业制造商，同时经营自主轮毂品牌。网站面向全球市场，承担三项核心任务：

1. 展示 URANUS 自主品牌及产品。
2. 展示自有工厂、生产制造和 OEM/ODM 能力。
3. 获取全球批发商、经销商、OEM/ODM 客户及个人买家的商业询盘。

经营原则：B2B 为主要业务，B2C 为辅助业务；自有品牌与 OEM/ODM 两条业务并重，但客户资料、项目资料和商业信息隔离。

## 2. 整体业务架构

一个 URANUS 主品牌、一个官方网站，四个业务板块：

- **BRAND**：自主品牌产品展示、批发、经销商及个人定制。
- **MANUFACTURING**：自有工厂、生产工艺、工程能力及质量控制。
- **OEM / ODM**：客户品牌定制制造、产品开发及 Private Label。
- **GLOBAL SUPPLY**：面向企业客户的全球轮毂供应链与采购合作。

四个板块属于同一企业，不代表四个独立消费者品牌。

## 3. 自有品牌产品矩阵

公开 WHEELS 目录只展示正式纳入 URANUS 品牌的自有产品。

1. **MONOBLOCK** — 一体式锻造轮毂（One-Piece Forged）。
2. **MULTI-PIECE** — 两片式及三片式轮毂（Two-Piece / Three-Piece）。
3. **MOTORSPORT** — 赛车及高性能轮毂（Motorsport / Performance）。
4. **CAST** — 铸造轮毂（Cast Alloy）。

每个产品详情页应展示产品图片、型号、尺寸、宽度、PCD、ET、中心孔、表面处理、可选配置、适配信息及询价入口。

产品系列、制造工艺和产品结构是不同分类维度。锻造/铸造属于工艺；一体式/两片式/三片式属于结构。不得混为同一分类。未确认具备的工艺不对外宣传。

## 4. 网站导航

| 一级导航 | 二级页面 / 内容 |
|---|---|
| HOME | 首页 |
| WHEELS | Monoblock、Multi-Piece、Motorsport、Cast、Product Detail |
| VEHICLE FITMENT | 车型查询、适配指南 |
| MANUFACTURING | Factory、Engineering、Production、Quality |
| OEM / ODM | OEM Manufacturing、ODM Development、Private Label |
| GLOBAL SUPPLY | Supply Capabilities、Wholesale Supply、Supply Inquiry |
| DEALERS | Dealer Program、Exclusive Distribution、Dealer Application |
| ABOUT | About URANUS、Brand Story、News、Contact |

全站统一设置 REQUEST A QUOTE 主要行动入口；各页面按客户需求进入对应询盘流程。

## 5. 四类业务流程

### 5.1 自有品牌销售
客户：全球批发商、经销商、改装店、个人买家。

产品浏览 → 选择型号 → 查看参数 → 提交询盘 → 销售沟通 → 报价 → 成交。

入口：Wholesale Inquiry、Become a Dealer、Custom Wheels Inquiry。

### 5.2 OEM / ODM
客户：海外轮毂品牌商、企业客户、进口商。

了解制造能力 → 选择 OEM 或 ODM → 提交项目需求 → 技术评估 → 报价 → 打样及测试 → 批量生产。

入口：OEM Inquiry、ODM Inquiry。

### 5.3 全球供应链
客户：有多品类轮毂采购需求的进口商、批发商及企业客户。

了解供应能力 → 提交采购需求 → 产品及供应资源匹配 → 报价 → 样品确认 → 订单交付。

供应范围可包括自有工厂产品及经审核的合作供应商产品，但必须明确区分产品来源。

入口：Wholesale Supply Inquiry、Supply Partnership Inquiry。

### 5.4 个人定制
客户：海外个人消费者及汽车改装用户。

选择车辆 → 确认车型和年份 → 选择轮毂系列 → 提交尺寸及定制需求 → 技术确认 → 报价。

入口：Vehicle Fitment、Custom Wheels Inquiry。

首期采用询价模式，不将在线购物车和在线支付设为必需功能。

## 6. 工厂与制造能力展示

MANUFACTURING 建议包含：

- Factory：工厂介绍、厂房、生产规模及生产线。
- Engineering：研发、设计、工程及客户定制能力。
- Forging：锻造工艺。
- Casting：铸造工艺。
- CNC Machining：精密加工。
- Quality Control：质量检测与控制。

展示内容必须基于真实工厂能力和可验证资料。

## 7. 品牌与商业业务隔离

| 业务内容 | 是否进入 URANUS 品牌目录 | 管理原则 |
|---|---|---|
| URANUS 自有品牌产品 | 是 | 完成品牌审核后公开展示 |
| OEM 客户专属产品 | 否 | 客户专属管理，未经授权不公开 |
| ODM 客户专属产品 | 否 | 按合同及知识产权约定管理 |
| 合作工厂产品 | 否 | 通过 Global Supply 独立承接 |
| 第三方品牌产品 | 否 | 明确品牌归属及转售授权 |

三个业务数据域：

- **Brand Domain**：自有品牌产品、SKU、公开规格及品牌图片。
- **OEM / ODM Domain**：客户图纸、技术规格、项目文件、报价及合同。
- **Supply Domain**：供应商资料、外协产品、采购成本及供应报价。

客户基础信息可以按授权共享；项目文件、报价、客户专属产品和供应商成本必须按业务权限隔离。不得将外协产品描述为自有工厂生产。

## 8. 首页内容架构

1. Hero Banner：品牌视觉与核心定位。
2. Brand Introduction：品牌及企业介绍。
3. Wheel Collections：四大产品系列。
4. Manufacturing Capabilities：自有工厂及制造能力。
5. Engineering & Quality：工程设计与质量控制。
6. OEM / ODM：企业定制制造。
7. Global Supply：全球供应链合作。
8. Dealer Partnership：全球经销商招募。
9. Featured Products：精选自有品牌产品。
10. Contact & Inquiry：商业合作及询盘入口。

## 9. 最终确认原则

1. 一个 URANUS 主品牌，一个官方网站。
2. 企业身份突出自有工厂制造商。
3. 自有品牌与 OEM/ODM 两条业务并重。
4. 公开产品目录只展示 URANUS 自有品牌产品。
5. 产品分为 Monoblock、Multi-Piece、Motorsport、Cast 四大系列。
6. Manufacturing 独立展示工厂及制造能力。
7. OEM/ODM 独立承接企业定制业务。
8. Global Supply 独立承接全球供应链业务。
9. B2B 为主要业务，B2C 为辅助业务。
10. 不同业务的客户资料、产品归属和商业信息严格区分。

---

本文件作为后续页面设计、功能规划和网站开发的统一架构依据。
