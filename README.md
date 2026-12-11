# shen

一个企业级全栈应用框架（能力对齐 `@fsiaonma/elpis`）：Koa 服务端 + Vue 3 前端工程化构建 + schema 驱动的低代码页面。

## 目录结构

```
shen/
├── index.js                  # 对外入口：serverStart / frontendBuild / Controller.Base / Service.Base
├── bin/
│   ├── start.js              # 服务端启动入口
│   └── build.js              # 前端构建入口
├── shen-core/                # 框架内核：Koa 实例创建 + 各类 loader
│   ├── env.js                # 环境判断（local / beta / production）
│   ├── index.js              # start()
│   └── loader/               # middleware / router-schema / controller / service / config / extend / router
├── app/                      # 框架层业务代码
│   ├── middleware.js         # 全局中间件注册（静态资源、模板渲染、body 解析、异常、签名、参数校验）
│   ├── middleware/           # 中间件实现
│   ├── controller/           # base / project / view
│   ├── service/              # base / project
│   ├── router/               # project / view 路由
│   ├── router-schema/        # API 参数校验 schema（ajv）
│   ├── extend/               # logger / database（挂到 app 上）
│   ├── view/entry.tpl        # 页面模板
│   ├── public/               # 静态资源
│   ├── webpack/              # 前端工程化构建（dev / prod）
│   └── pages/                # 前端页面（dashboard、widgets、store）
├── config/                   # 配置（default / local / beta / prod）
├── model/                    # model + project 配置解析
└── test/                     # mocha 测试
```

## 安装

```bash
npm install
```

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地启动服务端（`nodemon bin/start.js --env=local`） |
| `npm start` | 生产模式启动服务端 |
| `npm run build` | 生产环境前端构建 |
| `npm run build:local` | 本地开发环境前端构建 |
| `npm run lint` | ESLint 检查 |
| `npm test` | Mocha 测试 |

## 使用

### 启动服务端

```javascript
const { serverStart } = require('shen');

const app = serverStart({ name: 'shen' });
```

或直接：

```bash
npm run dev
# 默认 http://127.0.0.1:8080
```

### 前端构建

```javascript
const { frontendBuild } = require('shen');

frontendBuild(process.env._ENV); // local | production
```

### 配置优先级

`config/config.default.js` 会被 `config/config.{local,beta,prod}.js` 覆盖（按 `_ENV` 决定）。
本地私有配置可复制 `config/config.local.example.js` 为 `config/config.local.js`，该文件已被 `.gitignore` 忽略。

### API 签名

请求 `/api` 开头的接口需带 header：

| header | 说明 |
|--------|------|
| `s_t` | 毫秒时间戳 |
| `s_sign` | `md5(signKey + '_' + s_t)` |

签名 key 在 `config/config.default.js` 的 `apiSignVerify.signKey`，白名单路径见 `apiSignVerify.whiteList`。

## 扩展约定

- 服务端扩展写在 `app/` 下：`router-schema` / `router` / `controller` / `service` / `extend` / `middleware`
- 页面入口：`app/pages/**/entry.*.js`
- dashboard 自定义页面：`app/pages/dashboard/xxx`
- schema-view 动态组件：`app/pages/dashboard/complex-view/schema-view/components`，并在 `component-config.js` 注册
- schema-form 控件：`app/pages/widgets/schema-form/complex-view`，并在 `form-item-config.js` 注册
- schema-search-bar 控件：`app/pages/widgets/schema-search-bar/complex-view`，并在 `search-item-config.js` 注册

### model 配置结构

```javascript
{
  mode: 'dashboard',      // 模板类型
  name: '',               // 名称
  desc: '',               // 描述
  icon: '',               // icon
  homePage: '',           // 首页
  menu: [{
    key: '',              // 菜单唯一标识
    name: '',             // 菜单名称
    menuType: 'group',    // group | module
    subMenu: [],          // menuType === 'group'
    moduleType: 'schema', // sider | iframe | custom | schema
    siderConfig: { menu: [] },
    iframeConfig: { path: '' },
    customConfig: { path: '' },
    schemaConfig: { api: '', schema: {}, tableConfig: {}, searchConfig: {}, componentConfig: {} }
  }]
}
```

## License

ISC
