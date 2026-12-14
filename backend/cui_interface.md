## 接口记录

### GET /api/health
- HTTP方法：GET
- 请求参数：无
- 响应格式：
```json
{
  "code": 0,
  "msg": "服务运行正常",
  "data": { "time": "2026-11-30T..." }
}
```
- 修改时间：2026-11-30

### POST /api/db/test
- HTTP方法：POST
- 请求参数（JSON）：
```json
{
  "username": "root",
  "password": "root"
}
```
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| username | string | 是 | MySQL 用户名 |
| password | string | 否 | MySQL 密码 |
- 响应格式（成功）：
```json
{
  "code": 0,
  "msg": "数据库连接成功",
  "data": {
    "username": "root",
    "host": "127.0.0.1",
    "mysqlVersion": "8.0.xx",
    "connectedAt": "2026-11-30T..."
  }
}
```
- 响应格式（失败）：
```json
{
  "code": 1,
  "msg": "数据库连接失败：Access denied...",
  "data": null
}
```
- 修改时间：2026-11-30

### /api/novels/home
- HTTP: GET
- ����: ��ҳ�ۺ�����
- ��Ӧ: {"code":0,"msg":"ok","data":{"categories":[...],"hot":[...],"featured":[...],"latest":[...]}}

### /api/novels
- HTTP: GET
- ����: category_id, keyword, limit, offset
- ��Ӧ: {"code":0,"data":{"list":[...],"total":16}}

### /api/novels/:id
- HTTP: GET
- ��Ӧ: {"code":0,"data":{"novel":{...},"category":{...}}}

### /api/chapters/novel/:novelId
- HTTP: GET
- ��Ӧ: {"code":0,"data":[...]}

### /api/chapters/:id
- HTTP: GET
- ��Ӧ: {"code":0,"data":{cui_title,cui_content,...}}

### /api/users/login
- HTTP: POST
- ����: {"username":"admin","password":"admin123"}
- ��Ӧ: {"code":0,"data":{"id":1,"username":"admin","role":"admin"}}

### /api/users/register
- HTTP: POST
- ����: {"username":"xxx","password":"xxx"}
- ��Ӧ: {"code":0,"data":{"id":11}}

### /api/users/current
- HTTP: GET
- ��Ӧ: {"code":0,"data":{...}} �� {"code":1,"msg":"δ��¼"}

### /api/actions/bookshelf/toggle
- HTTP: POST
- ����: {"user_id":2,"novel_id":1}
- ��Ӧ: {"code":0,"data":{"action":"added"|"removed"}}

### /api/actions/comments/:novelId
- HTTP: GET
- ��Ӧ: {"code":0,"data":[...]}

### /api/admin/overview
- HTTP: GET
- ��Ӧ: {"code":0,"data":{"novelCount":16,"userCount":10,"categoryCount":10,"chapterCount":20,...}}

### /api/admin/novels
- HTTP: GET / POST / PUT / DELETE
- ����: С˵ CRUD �����ӿ�

### /api/categories
- HTTP: GET / POST / PUT / DELETE
- ����: ���� CRUD

---
�޸�ʱ��: 2026-12-03 | ��ģ��: Seed-Code

### GET /api/captcha
- HTTP方法：GET
- 请求参数：无
- 响应格式：SVG 验证码图片；同时写入 HttpOnly Cookie `cui_captcha`（4 位数字，5 分钟有效）
- 修改时间：2026-12-07

### POST /api/users/login（更新）
- HTTP方法：POST
- 请求参数（JSON）：
```json
{ "username": "admin", "password": "admin123", "captcha": "1234" }
```
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "id": 1, "username": "admin", "role": 2 } }
```
- 说明：`captcha` 必填且校验后立即失效；数据库中密码以 `cui_` 前缀加 MD5 摘要存储，明文旧数据登录时自动升级。
- 修改时间：2026-12-07

### GET /api/users/page（新增）
- HTTP方法：GET
- 请求参数：keyword、limit、offset；需管理员登录 Cookie
- 请求示例：`/api/users/page?keyword=reader&limit=10&offset=0`
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "list": [{ "cui_id": 2, "cui_username": "reader01", "cui_role": 1 }], "total": 9 } }
```
- 修改时间：2026-12-07

### GET /api/categories/page（新增）
- HTTP方法：GET
- 请求参数：keyword、limit、offset；需管理员登录 Cookie
- 请求示例：`/api/categories/page?keyword=经典&limit=10&offset=0`
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "list": [{ "cui_id": 7, "cui_name": "经典" }], "total": 1 } }
```
- 修改时间：2026-12-07

### GET /api/admin/novels（更新）
- HTTP方法：GET
- 请求参数：keyword、limit、offset；需管理员登录 Cookie
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "list": [{ "cui_id": 1, "cui_title": "斗破苍穹" }], "total": 43 } }
```
- 说明：`data` 由原来的数组改为 `{list,total}` 分页结构；所有 `/api/admin/*` 接口及用户/分类写接口均需管理员身份。
- 修改时间：2026-12-07

### GET /api/ai/status
- HTTP方法：GET
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "configured": false } }
```
- 说明：configured 表示后端是否已配置 LLM_API_KEY。
- 修改时间：2026-12-07

### POST /api/ai/recommend
- HTTP方法：POST
- 请求参数（JSON）：
```json
{ "preference": "喜欢悬疑推理和成长题材", "limit": 3 }
```
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "source": "local", "configured": false, "summary": "已按偏好关键词与评分完成本地智能筛选。", "items": [{ "id": 4, "title": "蝴蝶效应", "author": "冯贺", "reason": "匹配偏好「悬疑」，评分 4.5", "score": 14.0 }] } }
```
- 说明：配置了 LLM_API_KEY 时调用 OpenAI 兼容大模型接口；未配置或调用失败时回退本地标签匹配。密钥不返回前端。
- 修改时间：2026-12-07

### GET /api/users/:id（新增）
- HTTP方法：GET
- 请求参数：路径参数 id；需管理员登录 Cookie
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "cui_id": 2, "cui_username": "reader01", "cui_role": 1 } }
```
- 修改时间：2026-12-07

### POST /api/users（新增）
- HTTP方法：POST
- 请求参数（JSON）：
```json
{ "cui_username": "reader10", "cui_password": "reader123", "cui_role": 1 }
```
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "id": 11 } }
```
- 修改时间：2026-12-07

### PUT /api/users/:id（新增）
- HTTP方法：PUT
- 请求参数（JSON）：
```json
{ "cui_username": "reader10", "cui_role": 2, "cui_password": "newpass" }
```
- 说明：cui_password 留空则不修改密码；用户名重复时返回 code=1。
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": null }
```
- 修改时间：2026-12-07

### GET /api/ai/status（更新）
- HTTP方法：GET
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "configured": false, "keyless": true } }
```
- 说明：keyless=true 表示免密钥公开模型通道可用。
- 修改时间：2026-12-07

### POST /api/ai/recommend（更新）
- HTTP方法：POST
- 请求参数（JSON）：
```json
{ "preference": "悬疑 推理 成长", "limit": 3 }
```
- 响应格式（真实大模型调用成功）：
```json
{ "code": 0, "msg": "ok", "data": { "source": "llm", "configured": false, "provider": "pollinations", "summary": "已根据偏好完成大模型推荐", "items": [{ "id": 4, "title": "蝴蝶效应", "author": "试喻诗", "reason": "悬疑题材匹配", "score": 9 }] } }
```
- 说明：优先使用自有密钥调用 OpenAI 兼容接口；无密钥时真实请求免密钥公开文本模型；两者都失败才回退 source=local。
- 修改时间：2026-12-07

### POST /api/ai/ask（新增）
- HTTP方法：POST
- 请求参数（JSON）：
```json
{ "question": "有什么治愈的短篇推荐？" }
```
- 响应格式（大模型成功）：
```json
{ "code": 0, "msg": "ok", "data": { "answer": "推荐《麦迪心》等治愈短篇。", "source": "llm", "provider": "pollinations", "items": [{ "id": 1, "title": "麦迪心", "author": "试喻诗", "cover": null, "reason": "书中提到，点击查看" }] } }
```
- 响应格式（本地回退，source=local，含 note 字段）同上结构。
- 说明：优先自有密钥，其次免密钥公开模型，均失败则用本地书库关键词匹配回退；answer 中《书名》会映射为可点击书籍。
- 修改时间：2026-12-14
