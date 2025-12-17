# Vue 3 + TypeScript + Vite

Vue 3 + TypeScript + Vite Starter

一个基于 Vue 3、TypeScript 和 Vite 的前端项目模板，集成了路由、状态管理、API 请求封装等常用功能，遵循现代前端开发规范，适合快速搭建中大型前端项目。

✨ 特性 | 🚀 快速开始 | 📋 目录结构 | 🔧 核心配置 | 📖 开发规范 | 📦 构建部署 | 🤝 贡献指南

✨ 特性

- 📦 基于 Vite 构建，开发启动速度快、热更新高效

- 🔧 采用 TypeScript 开发，提供严格的类型校验，减少运行时错误

- 🖼️ 基于 Vue 3 组合式 API，代码组织更清晰、可维护性更强

- 🗺️ 集成 Vue Router 4，实现路由懒加载、路由守卫等功能

- 💾 集成 Pinia 状态管理，替代 Vuex，API 更简洁、支持 TypeScript 友好

- 📡 基于 Axios 封装 API 请求工具，支持请求/响应拦截、环境变量配置

- 🛡️ 集成 ESLint + Prettier，规范代码风格，保障代码质量

- 🎨 支持 CSS Modules、SCSS 预处理器，满足样式开发需求

🚀 快速开始

1. 环境准备

确保本地安装以下依赖：

- Node.js: v18.x 或 LTS 版本（下载地址）

- 包管理工具: npm/yarn/pnpm（推荐 pnpm，性能更优）

- 编辑器: VS Code（推荐插件：Volar、TypeScript Vue Plugin (Volar)、ESLint、Prettier）

环境验证：

# 验证 Node.js 版本
```
node -v
```
# 验证 npm 版本
```
npm -v
```
# 若使用 pnpm，需先全局安装
```
npm install -g pnpm
```
2. 克隆项目
```
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```
3. 安装依赖

# npm
```
npm install
```
# yarn
```
yarn install
```
# pnpm（推荐）
```
pnpm install
```
4. 启动开发服务器

# npm
```
npm run dev
```
# yarn
```
yarn dev
```
# pnpm
```
pnpm dev
```
启动成功后，访问终端输出的本地地址（默认：http://127.0.0.1:5173）即可看到项目首页。

5. 构建生产版本

# npm
```
npm run build
```

# yarn
```
yarn build
```

# pnpm
```
pnpm build
```

构建产物会输出到dist 目录，可直接用于部署。

📋 目录结构

```
src/
├── api/           # API 请求封装（按业务模块划分）
│   └── user.ts    # 用户相关接口示例
├── assets/        # 静态资源（图片、字体、全局样式等）
│   ├── images/    # 图片资源
│   └── styles/    # 全局样式
├── components/    # 通用组件（基础组件、业务组件）
│   ├── base/      # 基础组件（如 Button、Input 等）
│   └── business/  # 业务组件（如 UserCard、OrderList 等）
├── router/        # 路由配置
│   └── index.ts   # 路由规则定义
├── store/         # Pinia 状态管理
│   ├── index.ts   # Pinia 实例创建
│   └── modules/   # 按模块划分的 Store（如 user、cart 等）
├── types/         # TypeScript 类型定义（全局类型、接口等）
│   └── index.ts   # 类型导出
├── utils/         # 工具函数（如请求工具、格式化工具等）
│   └── request.ts # Axios 封装示例
├── views/         # 页面组件（与路由对应）
│   ├── HomeView.vue  # 首页示例
│   └── UserView.vue  # 用户页面示例
├── App.vue        # 根组件
├── main.ts        # 入口文件（初始化 App、挂载路由和 Pinia）
└── shims-vue.d.ts # Vue 单文件组件类型声明
.env.development   # 开发环境变量
.env.production    # 生产环境变量
.eslintrc.js       # ESLint 配置
.prettierrc.js     # Prettier 配置
index.html        # 入口 HTML 文件
package.json      # 项目依赖和脚本配置
tsconfig.json     # TypeScript 编译配置
vite.config.ts     # Vite 核心配置
README.md         # 项目说明文档（本文档）
```

🔧 核心配置

1. Vite 配置（vite.config.ts）

核心配置包括路径别名、开发服务器、构建配置等，示例如下：
```
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  // 插件配置
  plugins: [vue()],
  // 路径别名（@ 指向 src 目录）
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  // 开发服务器配置（解决跨域、端口设置等）
  server: {
    port: 5173, // 开发端口
    open: true, // 启动后自动打开浏览器
    proxy: {
      // 接口代理示例（解决跨域）
      '/api': {
        target: import.meta.env.VITE_API_BASE_URL,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  // 构建配置
  build: {
    outDir: 'dist', // 输出目录
    assetsDir: 'assets', // 静态资源目录
    sourcemap: false, // 生产环境是否生成 sourcemap（关闭可减小包体积）
    rollupOptions: {
      // 自定义打包入口（默认无需修改）
      input: path.resolve(__dirname, 'index.html')
    }
  }
})
```
2. 环境变量配置

项目支持不同环境的变量配置，需在 .env.development（开发环境）和 .env.production（生产环境）中定义：

# .env.development
```
VITE_API_BASE_URL=http://localhost:3000/api # 开发环境接口地址
VITE_APP_TITLE=Vue3-TS-Vite-Starter (开发环境)
```
# .env.production
```
VITE_API_BASE_URL=https://api.your-domain.com/api # 生产环境接口地址
VITE_APP_TITLE=Vue3-TS-Vite-Starter (生产环境)
```
在代码中通过 import.meta.env.VITE_XXX 访问环境变量（前缀 VITE_ 是 Vite 约定的，确保变量能被客户端访问）。

3. TypeScript 配置（tsconfig.json）

关键配置说明（确保 TypeScript 适配 Vue 3 开发）：
```js
{
  "compilerOptions": {
    "target": "ES2020", // 目标 ES 版本
    "module": "ESNext", // 模块系统
    "moduleResolution": "Node", // 模块解析方式
    "strict": true, // 开启严格类型检查（推荐）
    "jsx": "preserve", // JSX 处理方式（Vue 中保留）
    "sourceMap": true, // 生成 sourcemap
    "resolveJsonModule": true, // 支持导入 JSON 文件
    "esModuleInterop": true, // 兼容 CommonJS 模块
    "lib": ["ES2020", "DOM"], // 引入的库类型
    "paths": {
      "@/*": ["./src/*"] // 路径别名映射（与 Vite 配置一致）
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue"], // 需要编译的文件
  "references": [{ "path": "./tsconfig.node.json" }] // 关联 Node 环境的 TS 配置
}
```
📖 开发规范

1. 组件命名规范

- 单文件组件名：采用大驼峰（PascalCase），如 UserCard.vue、BaseButton.vue；

- 基础组件：统一前缀 Base，如 BaseInput.vue、BaseDialog.vue；

- 页面组件：放在 src/views 目录，命名与路由对应，如 HomeView.vue、UserDetailView.vue。

2. 组件编写规范

使用 Vue 3 组合式 API + <script setup lang="ts"> 编写组件，示例如下：
```vue
<template>
  <div class="user-card" :class="{ 'is-active': isActive }">
    <h2>{{ user.name }}</h2>
    <p>年龄：{{ user.age }}</p>
    <button @click="handleUpdateAge">增加年龄</button>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { User } from '@/types'

// 定义 Props（带类型校验）
const props = defineProps<{
  isActive?: boolean
  user: User
}>()

// 定义 Emit 事件
const emit = defineEmits<{
  (e: 'age-change', age: number): void
}>()

// 方法
const handleUpdateAge = () => {
  props.user.age++
  emit('age-change', props.user.age)
}
</script>

<style scoped lang="scss">
.user-card {
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 8px;
  transition: all 0.3s ease;

  &.is-active {
    border-color: #42b983;
    box-shadow: 0 0 8px rgba(66, 185, 131, 0.2);
  }
}
</style>
```
3. API 请求规范

- API 接口按业务模块划分，放在 src/api 目录，如 user.ts、order.ts；

- 使用封装的 request工具函数发起请求，统一处理请求头、响应拦截、错误处理；

- 接口返回类型需定义 TypeScript 接口，确保类型安全。

示例（src/api/user.ts）：
```
import request from '@/utils/request'
import type { User, LoginParams } from '@/types'

// 登录接口
export const login = (params: LoginParams) => {
  return request<{ token: string; user: User }>({
    url: '/auth/login',
    method: 'post',
    data: params
  })
}

// 获取用户信息接口
export const getUserInfo = (id: number) => {
  return request<User>({
    url: `/users/${id}`,
    method: 'get'
  })
}
```
4. 代码风格规范

- 使用 ESLint + Prettier 统一代码风格，提交代码前需通过 lint 检查；

- 变量命名：采用小驼峰（camelCase），常量命名采用全大写+下划线（UPPER_SNAKE_CASE）；

- 函数命名：采用小驼峰，语义化命名，如 handleUpdateAge 而非 fn1；

- 避免冗余代码，通用逻辑抽离为工具函数或组件。

相关脚本：

# 检查代码风格
npm run lint

# 自动修复代码风格问题
npm run lint:fix

📦 构建部署

1. 构建生产版本

pnpm run build

构建完成后，dist 目录下的文件即为可部署的静态资源。

2. 本地预览构建产物

pnpm run preview

访问终端输出的地址，即可预览生产环境的页面效果。

3. 部署方式

- 静态托管平台：如 Netlify、Vercel、GitHub Pages、阿里云 OSS 等，直接上传 dist 目录文件即可；

- 服务器部署：将 dist 目录文件放到 Nginx、Apache 等服务器的静态资源目录下，配置对应的域名和端口；

- CI/CD 部署：可通过 GitHub Actions 等工具实现自动化构建和部署（需配置对应的 workflow 文件）。

🤝 贡献指南

1. Fork 本仓库；

2. 创建特性分支：git checkout -b feature/your-feature；

3. 提交代码：git commit -m "feat: 新增xxx功能"（提交信息需遵循 Conventional Commits 规范）；

4. 推送分支：git push origin feature/your-feature；

5. 创建 Pull Request，描述清楚功能变更内容，等待审核。

