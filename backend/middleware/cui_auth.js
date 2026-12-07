/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
鉴权中间件 - 未登录访问后台接口时拦截
*/
const cuiRes = require('../config/cui_res');

function cuiGetUser(req) {
  const cookie = req.cookies && req.cookies.cui_user;
  if (!cookie) return null;
  try { return JSON.parse(cookie); } catch (e) { return null; }
}

function cuiAuthRequired(req, res, next) {
  const cuiUser = cuiGetUser(req);
  if (!cuiUser || !cuiUser.id) {
    return cuiRes(res, 401, '未登录，请先登录');
  }
  req.cuiUser = cuiUser;
  next();
}

function cuiAdminRequired(req, res, next) {
  const cuiUser = cuiGetUser(req);
  if (!cuiUser || !cuiUser.id) {
    return cuiRes(res, 401, '未登录，请先登录');
  }
  if (Number(cuiUser.role) !== 2) {
    return cuiRes(res, 403, '无管理员权限');
  }
  req.cuiUser = cuiUser;
  next();
}

module.exports = { cuiAuthRequired, cuiAdminRequired, cuiGetUser };
