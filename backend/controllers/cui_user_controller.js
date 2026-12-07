/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
用户控制器
*/
const cuiUserModel = require('../models/cui_user_model');
const cuiRes = require('../config/cui_res');

const cuiUserController = {
  async cuiLogin(req, res) {
    try {
      const { username, password, captcha } = req.body;
      if (!username || !password) return cuiRes(res, 1, '用户名或密码不能为空');
      // 图形验证码必填，校验后立即失效，防止重复使用
      const cuiCaptcha = req.cookies && req.cookies.cui_captcha;
      if (!captcha || !cuiCaptcha) {
        return cuiRes(res, 1, '请输入验证码');
      }
      if (String(captcha).toUpperCase() !== String(cuiCaptcha).toUpperCase()) {
        res.clearCookie('cui_captcha');
        return cuiRes(res, 1, '验证码错误');
      }
      res.clearCookie('cui_captcha');
      const user = await cuiUserModel.cuiLogin(username, password);
      if (!user) return cuiRes(res, 1, '用户名或密码错误');
      res.cookie('cui_user', JSON.stringify({ id: user.cui_id, username: user.cui_username, role: user.cui_role }), { maxAge: 7 * 24 * 3600 * 1000 });
      cuiRes(res, 0, 'ok', { id: user.cui_id, username: user.cui_username, role: user.cui_role });
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiRegister(req, res) {
    try {
      const { username, password } = req.body;
      if (!username || !password) return cuiRes(res, 1, '用户名或密码不能为空');
      const r = await cuiUserModel.cuiRegister(username, password);
      if (r.code !== 0) return cuiRes(res, 1, r.msg);
      cuiRes(res, 0, 'ok', { id: r.id });
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiLogout(req, res) {
    res.clearCookie('cui_user');
    cuiRes(res, 0, 'ok');
  },
  async cuiCurrent(req, res) {
    try {
      const cookie = req.cookies && req.cookies.cui_user;
      if (!cookie) return cuiRes(res, 1, '未登录');
      cuiRes(res, 0, 'ok', JSON.parse(cookie));
    } catch (e) { cuiRes(res, 1, '未登录'); }
  },
  async cuiPage(req, res) {
    try { cuiRes(res, 0, 'ok', await cuiUserModel.cuiPage(req.query)); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiDetail(req, res) {
    try {
      const user = await cuiUserModel.cuiGetById(req.params.id);
      if (!user) return cuiRes(res, 1, '用户不存在');
      cuiRes(res, 0, 'ok', user);
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiCreate(req, res) {
    try {
      const { cui_username, cui_password, cui_role } = req.body;
      if (!cui_username || !cui_password) return cuiRes(res, 1, '用户名或密码不能为空');
      const r = await cuiUserModel.cuiAdminCreate({ cui_username, cui_password, cui_role });
      if (r.code !== 0) return cuiRes(res, 1, r.msg);
      cuiRes(res, 0, 'ok', { id: r.id });
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiUpdate(req, res) {
    try {
      const { cui_username, cui_password, cui_role } = req.body;
      if (!cui_username) return cuiRes(res, 1, '用户名不能为空');
      const r = await cuiUserModel.cuiAdminUpdate(req.params.id, { cui_username, cui_password, cui_role });
      if (r.code !== 0) return cuiRes(res, 1, r.msg);
      cuiRes(res, 0, 'ok');
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiList(req, res) {
    try { cuiRes(res, 0, 'ok', await cuiUserModel.cuiList()); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiDelete(req, res) {
    try { await cuiUserModel.cuiDelete(req.params.id); cuiRes(res, 0, 'ok'); }
    catch (e) { cuiRes(res, 1, e.message); }
  }
};
module.exports = cuiUserController;
