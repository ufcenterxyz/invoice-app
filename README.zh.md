# Invoice App

[English](./README.md)

> 🤖 本项目完全通过与 [Verdent](https://www.verdent.ai/) 的 AI 对话构建，100% 的代码由对话生成。

一个专业的发票生成与管理系统，基于 Next.js 15、HeroUI、Prisma 和 MySQL 构建。

![MIT License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ 功能特性

- **多公司管理** — 创建和管理多个公司，支持上传 Logo、印章和银行信息
- **客户管理** — 完整的客户信息增删改查
- **发票创建** — 选择公司/客户，动态添加明细行项
- **PDF 导出** — 导出专业发票 PDF，可选择是否包含公司印章/签名
- **发票状态跟踪** — 跟踪发票生命周期：草稿 → 已定稿 → 已支付 / 已取消
- **多币种支持** — 支持使用不同货币创建发票
- **Google OAuth 登录** — 通过 Google 账户安全认证
- **响应式 UI** — 使用 HeroUI 和 Tailwind CSS 构建的美观现代界面

## 🛠 技术栈

| 层级 | 技术 |
|------|------|
| **前端** | Next.js 15 (App Router)、React 18、TypeScript |
| **UI** | HeroUI v2、Tailwind CSS |
| **认证** | NextAuth.js v5 (Auth.js)、Google OAuth |
| **数据库** | MySQL 8（通过 Docker） |
| **ORM** | Prisma |
| **PDF** | jsPDF、html2canvas |

## 🚀 快速开始

### 前置要求

- [Node.js](https://nodejs.org/) 18+
- [Docker](https://www.docker.com/) 和 Docker Compose
- [Yarn](https://yarnpkg.com/) 包管理器
- 一个 [Google OAuth](https://console.cloud.google.com/) 应用（需要 Client ID 和 Secret）

### 安装步骤

1. **克隆仓库**

   ```bash
   git clone https://github.com/ufcenterxyz/invoice-app.git
   cd invoice-app
   ```

2. **安装依赖**

   ```bash
   yarn install
   ```

3. **配置环境变量**

   ```bash
   cp .env.example .env
   ```

   编辑 `.env` 文件，填入你的实际配置值。详见[环境变量](#-环境变量)章节。

4. **启动 MySQL 数据库**

   ```bash
   docker-compose up -d
   ```

5. **执行数据库迁移**

   ```bash
   npx prisma migrate dev
   ```

6. **启动开发服务器**

   ```bash
   yarn dev
   ```

7. **打开浏览器** 访问 [http://localhost:3000](http://localhost:3000)

## ⚙️ 环境变量

将 `.env.example` 复制为 `.env` 并配置以下变量：

| 变量 | 说明 |
|------|------|
| `MYSQL_ROOT_PASSWORD` | Docker 中 MySQL 的 root 密码 |
| `MYSQL_DATABASE` | 数据库名称（默认：`invoice_db`） |
| `MYSQL_USER` | 数据库用户名（默认：`invoice_user`） |
| `MYSQL_PASSWORD` | 数据库用户密码 |
| `MYSQL_PORT` | MySQL 映射到宿主机的端口（默认：`3307`） |
| `DATABASE_URL` | Prisma 数据库连接字符串 |
| `AUTH_SECRET` | NextAuth.js 密钥（可通过 `openssl rand -base64 32` 生成） |
| `AUTH_URL` | 应用 URL（默认：`http://localhost:3000`） |
| `GOOGLE_CLIENT_ID` | Google OAuth 客户端 ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth 客户端密钥 |

## 📡 API 接口

### 公司

| 方法 | 端点 | 说明 |
|------|------|------|
| `GET` | `/api/company` | 获取所有公司 |
| `POST` | `/api/company` | 创建公司 |
| `GET` | `/api/company/[id]` | 获取单个公司 |
| `PUT` | `/api/company/[id]` | 更新公司 |
| `DELETE` | `/api/company/[id]` | 删除公司 |

### 客户

| 方法 | 端点 | 说明 |
|------|------|------|
| `GET` | `/api/customers` | 获取所有客户 |
| `POST` | `/api/customers` | 创建客户 |
| `GET` | `/api/customers/[id]` | 获取单个客户 |
| `PUT` | `/api/customers/[id]` | 更新客户 |
| `DELETE` | `/api/customers/[id]` | 删除客户 |

### 发票

| 方法 | 端点 | 说明 |
|------|------|------|
| `GET` | `/api/invoices` | 获取所有发票 |
| `POST` | `/api/invoices` | 创建发票 |
| `GET` | `/api/invoices/[id]` | 获取单张发票 |
| `PUT` | `/api/invoices/[id]` | 更新发票 |
| `DELETE` | `/api/invoices/[id]` | 删除发票 |

### 文件上传

| 方法 | 端点 | 说明 |
|------|------|------|
| `POST` | `/api/upload` | 上传文件（Logo / 印章） |

## 🗄 数据库结构

应用使用以下主要数据表：

- **Company** — 公司信息、银行详情、Logo 和印章
- **Customer** — 客户联系方式和地址信息
- **Invoice** — 发票头信息，包含日期、金额、状态、币种
- **InvoiceItem** — 发票明细行项

**表关系：**

```
Company (1) ──→ (N) Invoice
Customer (1) ──→ (N) Invoice
Invoice (1) ──→ (N) InvoiceItem
User (1) ──→ (N) Company, Customer, Invoice
```

## 🐳 Docker

启动数据库：

```bash
docker-compose up -d
```

停止数据库：

```bash
docker-compose down
```

重置数据库（⚠️ 会销毁所有数据）：

```bash
docker-compose down -v
npx prisma migrate reset
```

使用 Prisma Studio 查看数据库：

```bash
npx prisma studio
```

## 🤝 参与贡献

欢迎贡献！请查看 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解贡献指南。

## 📄 开源协议

[MIT](./LICENSE) © 2026 ufcenterxyz

---

使用 ❤️ 和 [Verdent AI](https://www.verdent.ai/) 构建
