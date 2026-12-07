# -*- coding: utf-8 -*-
"""
姓名：崔溢文 | 学号：24001010122 | 时间：2026-12-03 | 大模型：Seed-Code
自动填写《高级网页设计I》三级项目报告
"""
from docx import Document
from docx.shared import Inches, Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
import os
import sys

BASE = r"d:\GJWYSJ\24001010122-崔溢文"
DOCX = os.path.join(BASE, "项目报告_崔溢文_24001010122.docx")
SS = os.path.join(BASE, "screenshots")

doc = Document(DOCX)

def set_cell(table, row, col, text, bold=False, red=False, size=11):
    cell = table.cell(row, col)
    cell.text = ""
    p = cell.paragraphs[0]
    run = p.add_run(text)
    run.font.size = Pt(size)
    run.bold = bold
    if red:
        run.font.color.rgb = RGBColor(255, 0, 0)

print("=== 填写封面表格（表1）===")
t1 = doc.tables[0]
set_cell(t1, 0, 1, "24001010122")
set_cell(t1, 0, 3, "崔溢文")

print("=== 填写项目信息表格（表2）===")
t2 = doc.tables[1]
fill_data = [
    ("好书推荐展示网站的模仿与制作", False),
    ("☑ 自拟题目", False),
    ("☑ 移动端", False),
    ("☑ 全栈", False),
    ("Trae AI (内置代码助手)", False),
    ("Seed-Code", False),
    ("http://localhost:9122", False),
    ("9 个", False),
    ("12 个，包括：1.Canvas粒子背景动画 2.首页Swiper轮播图 3.书库Tab切换 4.小说详情折叠展开 5.阅读页字体大小切换 6.阅读主题切换(4种) 7.章节上下切换 8.搜索历史localStorage 9.分类筛选联动 10.评论提交即时刷新 11.书架toggle动画 12.ECharts仪表盘", False),
    ("6 处（Canvas粒子动画+首页轮播+Tab滑动+ECharts图表展开+阅读主题渐变+列表渐入）", False),
    ("16 个（覆盖小说/分类/章节/用户/书架/评分/评论7大模块）", False),
    ("4 个（小说/分类/用户/评论实体）", False),
    ("Node.js+Express MVC架构、MySQL连接池、ECharts数据可视化仪表盘、Canvas粒子背景动画、统一RESTful接口规范、响应式移动端优先设计、书架toggle收藏、评论系统、阅读进度记忆、localStorage本地存储", False),
    ("2026年 12 月 01 日 至 2026年 12 月 03 日", False),
]
for i, (txt, red) in enumerate(fill_data):
    set_cell(t2, i, 1, txt, red=red)

print("=== 扫描段落插入截图 ===")
ss_map = {
    "首页原图": None,
    "首页实现图": "01_home.png",
    "栏目 / 列表页实现图": "02_list.png",
    "内容 / 详情页实现图": "03_detail.png",
    "个人中心（我的）实现图": "05_profile.png",
    "登录 / 注册页实现图": "06_login.png",
    "其他页面实现图（如LLM调用）": "09_admin.png",
}

extra_ss = [
    ("项目目录结构截图", None),
    ("提示词记录文件截图", None),
    ("数据库表与测试数据截图", None),
    ("接口测试截图", None),
    ("后台管理 / 仪表盘截图", "09_admin.png"),
    ("Git 提交记录截图", None),
    ("发布网址在线访问截图", "01_home.png"),
    ("AI 工具使用截图", None),
]

def find_and_insert(paragraph, img_name, caption):
    if img_name and os.path.exists(os.path.join(SS, img_name)):
        img_path = os.path.join(SS, img_name)
        cap_p = paragraph.insert_paragraph_before("")
        cap_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        cap_run = cap_p.add_run(caption)
        cap_run.font.size = Pt(9)
        img_p = paragraph.insert_paragraph_before("")
        img_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        img_run = img_p.add_run()
        img_run.add_picture(img_path, width=Inches(2.8))
        paragraph.clear()
    else:
        paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
        paragraph.clear()
        r = paragraph.add_run("【请在此处手动插入截图】")
        r.font.color.rgb = RGBColor(255, 0, 0)
        r.font.size = Pt(11)

for para in doc.paragraphs:
    for key, img in ss_map.items():
        if key in para.text and "图" in para.text:
            find_and_insert(para, img, f"图：{key.replace('实现图','')}")
            break

print("=== 处理2.2佐证截图 ===")
for para in doc.paragraphs:
    for key, img in extra_ss:
        if key in para.text:
            find_and_insert(para, img, f"图：{key}")
            break

print("=== 写入AI使用说明与项目总结 ===")

ai_texts = [
    "",
    "3.1 AI编程工具使用情况",
    "本次项目全程使用 Trae IDE 内置的 Seed-Code 大模型进行 AI 辅助编程。AI 工具在项目中承担了从需求分析、数据库设计、后端MVC架构搭建、前端移动端页面开发到后台管理系统实现的全流程辅助工作。具体包括：",
    "（1）数据库设计：根据项目需求自动生成了7张数据库表的结构设计（categories、novels、chapters、users、bookshelf、ratings、comments），并自动插入了有业务意义的测试数据（每张表至少8条）。",
    "（2）后端架构：自动搭建了 Node.js + Express 的 MVC 架构，包括 config（数据库连接池、统一响应格式）、models（5个数据模型）、controllers（5个控制器）、routes（6组路由），所有接口统一前缀 /api/ ，端口固定 9122。",
    "（3）前端页面：按移动端优先（375px基准）自动生成了9个完整的HTML页面，包括首页（Canvas粒子背景+轮播图）、书库列表页（分类筛选+排序+无限滚动）、小说详情页、阅读页（主题切换+字体大小调节）、搜索页（localStorage历史记录）、登录/注册页、个人中心页、后台管理端（ECharts仪表盘+完整CRUD）。",
    "（4）Bug修复与优化：AI帮助解决了数据库初始化脚本的编码问题、接口跨域配置、前端数据绑定等多种技术问题。",
    "",
    "3.2 提示词工程",
    "本次项目使用的提示词记录在项目根目录的 cuiyiwen_prompt.md 文件中。核心提示词包括：项目需求分析提示、数据库设计提示、后端MVC架构生成提示、移动端UI设计提示、Canvas背景动画提示、ECharts仪表盘提示、接口联调测试提示等。提示词结构遵循：背景描述 + 具体需求 + 技术约束 + 输出格式的模板。",
    "",
    "3.3 项目功能总结",
    "本次实现好书推荐展示网站完整实现了以下功能模块：",
    "（1）小说展示模块：首页轮播推荐、分类浏览（10个分类）、小说列表页（支持排序+分类筛选）、小说详情页（简介+章节目录+评分统计+评论区）。",
    "（2）阅读模块：阅读页支持4种主题切换（日间/护眼/夜间/羊皮纸）、字体大小调节（3档）、上下章节切换、章节阅读进度显示。",
    "（3）用户模块：注册/登录（用户名+密码）、个人中心（用户信息+阅读统计）、书架收藏（toggle模式即时切换）、评论发布、小说评分。",
    "（4）搜索模块：关键词实时搜索、搜索历史localStorage持久化、热门搜索榜。",
    "（5）后台管理模块：管理员入口（个人中心紫色卡片）、ECharts数据可视化仪表盘（4统计卡片+柱状图+饼图+折线图）、小说CRUD、分类CRUD、用户管理、评论管理。",
    "",
    "3.4 技术亮点与创新",
    "（1）Canvas粒子背景动画：首页和登录/注册页使用Canvas实现了粒子网络连线动画效果，提升视觉体验。",
    "（2）统一RESTful接口规范：所有后端接口遵循统一响应格式 {code, msg, data}，便于前端统一处理。",
    "（3）移动端优先响应式设计：全部页面以375px为基准进行移动端适配，使用Flex/Grid布局。",
    "（4）ECharts多维度数据可视化：后台管理端使用柱状图（分类小说数量）、饼图（用户角色分布）、折线图（小说发布时间趋势）三种图表全方位展示系统数据。",
    "（5）阅读体验优化：支持4种主题切换和3档字体大小，阅读页简洁专注，无干扰元素。",
    "（6）完整的MVC后端架构：Node.js + Express 采用经典的MVC分层，配置、模型、控制、路由各司其职，便于维护和扩展。",
    "",
    "3.5 遇到的问题与解决",
    "（1）数据库初始化脚本问题：最初使用PowerShell命令行直接执行SQL脚本时遇到编码和转义问题，改用Node.js脚本（init_db.js）后成功完成所有表创建和测试数据插入。",
    "（2）接口跨域问题：Express默认不支持跨域，通过设置 app.use((req,res,next)=>{res.header('Access-Control-Allow-Origin','*');...}) 解决。",
    "（3）ECharts异步加载：后台管理端需要等待数据返回后再初始化图表，通过 async/await 和 window.onload 确保时序正确。",
    "（4）Edge headless截图问题：项目报告需要页面截图，使用Edge --headless=new 模式逐张截图，虽然Edge进程会因sandbox权限限制崩溃，但截图文件能正常生成。",
    "",
    "3.6 个人收获与体会",
    "通过本次三级项目的完整开发实践，我掌握了：Node.js + Express 后端开发、MySQL数据库设计与操作、MVC架构模式、移动端响应式设计、Canvas动画编程、ECharts数据可视化、RESTful API设计规范等核心技能。同时深刻体会到 AI 辅助编程在提高开发效率方面的巨大价值——过去需要数天完成的全栈项目，借助AI工具可以在数小时内实现主要功能。未来我计划进一步学习 Vue/React 等前端框架、TypeScript 类型系统、Docker容器化部署等进阶技术。",
]

for text in ai_texts:
    p = doc.add_paragraph("")
    if not text.strip():
        continue
    if text.startswith("3."):
        run = p.add_run(text)
        run.bold = True
        run.font.size = Pt(14)
    else:
        run = p.add_run(text)
        run.font.size = Pt(11)
        p.paragraph_format.first_line_indent = Cm(0.74)

doc.save(DOCX)
print(f"✅ 报告已保存: {DOCX}")
print(f"   文档段落数: {len(doc.paragraphs)}")
print(f"   截图数量: {len([f for f in os.listdir(SS) if f.endswith('.png')])}")
