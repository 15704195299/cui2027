# 好书推荐展示网站（移动端）

姓名：崔溢文　学号：24001010122

## 一、项目概况

本项目是一个移动端好书推荐展示网站，以"轻悦小说"为品牌名。用户可以浏览书库、按分类筛选、搜索书籍、查看书籍详情、将书籍加入书架、在鱼塘社区发帖讨论，管理员可在后台管理小说、分类、用户并查看数据仪表盘。

- 前台页面 14 个：首页、书库列表、书籍详情、阅读页、搜索、书架、鱼塘、个人中心、功能详情、登录、注册、数据库连接、后台管理、AI 选书助手
- 页面相似度路径：**还原路径**。参考截图保存在 `screenshots/` 目录（01_home.png 等 9 张），首页顶部标签、轮播图、快捷入口、底部导航均按参考图还原，搭配原创的手写体青绿色主题。

## 二、技术架构

| 层 | 技术 |
|---|---|
| 前端 | 原生 HTML5 + CSS3 + JavaScript（ES6+），无框架、无 CDN |
| 后端 | Node.js + Express 5，RESTful 风格 JSON 接口 |
| 数据库 | MySQL 8，`cuiyiwen_db`，连接池 `mysql2/promise` |
| 图表 | ECharts 5（本地 `frontend/js/echarts.min.js`） |
| 版本管理 | Git + GitHub |

目录结构：

```
frontend/    前端页面、css/、js/、images/（全部静态资源本地）
backend/     后端 Entry、config/、controllers/、models/、routes/、services/、scripts/
screenshots/ 页面运行截图
```

后端路径：路径 A（真实后端 + 真实数据库）。

## 三、本地运行步骤

1. 安装 MySQL，新建数据库 `cuiyiwen_db`，导入 `backend/cui_database.md` 中的建表 SQL（含测试数据）。
2. 配置 `backend/.env`（参考 `backend/.env.example`：`DB_USER`、`DB_PASSWORD`、`DB_HOST`、`DB_NAME`、`PORT=9122`）。可选配置 `LLM_API_KEY`、`LLM_BASE_URL`、`LLM_MODEL` 启用真实大模型推荐；未配置密钥时请求免密钥公开文本模型 `text.pollinations.ai`，网络异常才回退本地智能推荐。`.env` 不提交到 Git。
3. 安装后端依赖：

```bash
cd backend
npm install
node index.js
```

4. 浏览器访问 `http://localhost:9122`（后端同时托管前端静态资源）。

前端单独预览：用任意静态服务器托管 `frontend/` 目录即可（如 `npx serve frontend`），此时 API 请求会自动指向 9122 端口的后端。

## 四、接口与数据

- 接口文档：`backend/cui_interface.md`（含每个接口的路径、方法、请求参数与响应示例）
- 数据库文档：`backend/cui_database.md`（按执行顺序记录建表 SQL 与测试数据）
- 提示词记录：`cuiyiwen_prompt.md`
- 前后台数据已同步：首页按参考图展示 20 本，书库列表与搜索页可展示全部 43 本；后台展示的 43 本书与前台共享书库 `frontend/js/cui_catalog.js` 保持一致。
- AI 接口：`GET /api/ai/status` 查询密钥配置状态；`POST /api/ai/recommend` 根据阅读偏好返回推荐书籍。推荐结果含 `source` 字段，区分大模型生成与本地回退。

## 五、JavaScript 效果与动画

JavaScript 效果（含用途与触发方式）：

1. **顶部轮播图**：`setInterval` 每 3.5 秒自动切换 4 张横幅图（自动触发）。
2. **tab 选项卡**：首页分类标签、书库排序标签、书架筛选标签，点击切换内容（click 触发）。
3. **滚动监听**：阅读页滚动时显示/隐藏顶部工具栏（scroll 触发）。
4. **本地存储**：加入书架、阅读进度使用 `localStorage` 持久化（点击按钮触发）。
5. **表单校验**：登录、注册、数据库连接表单的必填与格式校验（submit/keydown 触发）。
6. **搜索过滤**：搜索页按关键词实时匹配书库，鱼塘发布文字帖（input/click 触发）。
7. **换一换**：首页榜单点击按钮轮换书籍（click 触发）。
8. **搜索结果关键词高亮**：搜索结果标题、作者、简介中匹配关键词的部分用浅黄色高亮显示（input/keydown/click 触发搜索后生效）。

动画（含触发条件、时长、缓动）：

1. **Canvas 粒子背景**：页面加载即运行，`requestAnimationFrame` 循环，粒子青绿色，缓慢漂移（无限循环，线性）。
2. **CSS transition**：按钮悬停、tab 切换、弹窗淡入，`transition: all 0.2s ease`（hover/click 触发，200ms，ease）。
3. **CSS keyframes 浮动动画**：首页装饰元素使用 `@keyframes cui-float`，`4s ease-in-out infinite`（页面加载即循环）。

## 六、安全与后台能力

1. **登录安全**：用户密码使用 `MD5(cui_ + 明文)` 摘要存储，旧明文数据在首次登录时自动升级；登录必须填写 4 位 SVG 图形验证码，验证码校验后立即失效。
2. **状态保持**：登录成功后由后端写入 `cui_user` Cookie，前端公共 API 统一携带 `credentials: 'include'`；`GET /api/users/current` 用于恢复登录态。
3. **接口鉴权**：`/api/admin/*` 以及分类、用户的写接口统一由 `cuiAdminRequired` 中间件拦截，未登录返回 401，普通用户返回 403。
4. **后台分页搜索与 CRUD**：小说、分类、用户三个实体均具备增、删、改、查，并支持 `keyword / limit / offset` 分页查询，后台表格每页 10 条并显示总条数。
5. **后台图表真实驱动**：ECharts 柱状图、饼图、折线图全部来自 `/api/admin/overview` 统计接口，无写死数据。

## 七、LLM 调用说明

- **功能页面**：`frontend/ai.html`（AI 选书助手），入口在底部导航“我的” → “AI 选书助手”，也可直接访问 `/ai.html`。
- **调用目的**：把“阅读偏好”自然语言转换为书籍推荐结果，减少用户在 43 本书中手工筛选的成本。
- **实现方式**：前端提交偏好到 `POST /api/ai/recommend`；后端优先从环境变量读取 `LLM_API_KEY`，通过 OpenAI 兼容的 `/chat/completions` 接口调用大模型；未配置密钥时，调用免密钥公开文本模型接口 `https://text.pollinations.ai/`。候选书籍先经本地评分筛出 8 本，再组成严格 JSON 提示词发给模型，要求返回 `{summary, items}`。密钥只存在于后端，不出现在前端代码或响应中。
- **运行效果**：真实大模型调用成功时 `source=llm`，并通过 `provider` 区分自有密钥或 `pollinations`；网络异常且两种模型都不可用时 `source=local`，自动回退为“关键词标签 + 评分”的本地智能推荐。已验证公开模型端点直接请求可返回合规 JSON，并用模拟响应验证了推荐解析与渲染路径。

## 八、扩展技术、创新性与实用性

1. **前后台数据同源**：前台静态书库与后台 MySQL 通过同步脚本保持一致，兼顾首屏速度与后台 CRUD。
2. **离线友好的静态数据**：网络异常时前台书籍仍可浏览，API 请求自动降级到本地书库。
3. **鱼塘文字社区**：无图片依赖的发帖讨论区，数据存本地，属于自有功能扩展。
4. **AI 选书助手**：将大模型能力嵌入真实业务流程，并提供无密钥回退方案，兼顾评分要求与实际可用性。
5. **自定义图标**：底部导航使用从参考图裁切的 8 个 PNG 图标（选中/未选中两套），配合 SVG 线性图标；另引入本地 iconfont 图标包 `frontend/fonts/`，用于书架搜索、个人中心账号、鱼塘发布等操作图标，全部本地加载，超过 3 处自定义图标。
6. **实用价值**：以移动端阅读场景为核心，分类、搜索、书架、发帖、选书助手形成完整使用闭环；数据均来自真实业务语义，并非纯静态展示。

## 九、测试与问题修复记录

- **功能自查**：详情页通过 `location.search` 解析 id 并调用详情接口；未登录访问 `/api/admin/overview` 返回 401；普通用户访问返回 403；图表数据来自接口；无 CDN 引用；`.env` 与 `node_modules` 已加入 `.gitignore`。
- **浏览器验证**：Chrome 内核浏览器 799×827 视口下，后台未登录自动跳转登录页，登录后小说/分类/用户三表均显示 10 条分页；搜索“狐月”“经典”“reader”分别得到 1、1、9 条结果；AI 助手返回 3 张可点击详情卡片。
- **问题修复**：修复后台页重复覆盖 `CUI.api` 导致 Cookie 未携带的问题；修复 `/api/admin/novels` 返回结构改为 `{list,total}` 后表格不渲染的问题；修复 MySQL `sha256_password` 公钥检索失败；修复从项目根目录启动时 `.env` 路径读取错误。

## 十、答辩要点

- 前后端如何分离：静态资源由 Express 托管，数据统一走 `/api/*` JSON 接口，响应格式固定为 `{code,msg,data}`。
- 详情页如何做到“一份模板对应多条数据”：列表项携带 id，详情页用 `URLSearchParams` 解析后请求 `/api/novels/:id`。
- 后台如何鉴权：登录写 HttpOnly Cookie，中间件读取并校验 `role=2`，未登录 401、越权 403。
- LLM 如何保证密钥安全：只在后端读取环境变量，前端仅提交偏好文本；无密钥时自动降级，不影响演示。
- 数据库如何重建：按 `backend/cui_database.md` 顺序执行 SQL，含 11 个用户、10 个分类、43 本书等测试数据。

## 十一、发布链接

GitHub：https://github.com/15704195299/cui2027.git
