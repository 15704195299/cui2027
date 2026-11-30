##项目结构与技术栈
-前端：frontend/目录
  -原生HTML、CSS、JavaScript，禁止使用任何第三方库、框架、CDN链接（supabase和eecharts可以用）
  -目录结构：frontend/下建css/、js/、fonts/、images/子目录；
    fonts/存放iconfont图标文件（如果有）
-后端：backend/目录，Node.js + Express，RESTful+MVC 风格，
  所有接口以/api/为前缀，端口固定为  9122 ，
  并以express.static托管frontend/目录
  后端支持所有跨域访问。
-后端依赖安装：优先cnpm i包名；失败或超时则使用npm i包名
-数据库：  MySQL （用户名root、密码：root）
-数据库凭据写入backend/.env（变量名：DB_USER、DB_PASSWORD、
  DB_HOST、DB_NAME），不得出现在代码或AGENTS.md中；
  .env同时加入.gitignore
- 根据后端的要求自行建立和修改数据库表，每张表建立后，插入至少8条有真实业务意义的测试数据

##命名与注释
- CSS类名、JS变量名、JS函数名、数据库表名（及字段相关命名）
  一律以cui_ 开头
-每个文件头部包含注释块：
  姓名：【崔溢文】|学号：【24001010122】 |
  时间：yyyy-mm-dd |大模型：{本次使用的大模型名称}

##记录文件（一律追加写入，禁止覆盖已有内容）
- cuiyiwen_prompt.md（项目根目录）：每次向AI发出开发指令后，
  追加记录：时间|提示词全文|大模型名称
- backend/cui_interface.md：每次创建或修改接口后，追加：
  接口路径| HTTP方法|请求参数（含示例）|
  响应格式（含JSON示例）|修改时间
- backend/cui_database.md：每次建表、改表或插入数据后，
  按执行顺序追加对应SQL语句（含测试数据的INSERT），
  要求仅凭此文件即可在新机器上完整重建数据库
-统一JSON响应格式：{ "code": 0, "msg": "提示信息", "data": {...} }，
  code=0表示成功，非0表示失败

##前端约定
-服务器返回的数据和错误信息输出到浏览器控制台（console.log /
  console.error）；
-新建HTML页面后，在frontend/index.html中追加超链接入口；
  文件名包含detail的页面除外
