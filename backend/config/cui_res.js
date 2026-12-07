/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
统一返回格式工具
*/
function cuiRes(cuiResObj, code, msg, data) {
  cuiResObj.json({ code: code === undefined ? 0 : code, msg: msg || '', data: data || null });
}
module.exports = cuiRes;
