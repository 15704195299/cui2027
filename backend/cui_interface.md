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
