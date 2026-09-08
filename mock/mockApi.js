/*
 * 时间:  2026-09-06
 * 作者:  YaYa
 * 描述:  模拟后端接口
 */

//创建MockApi对象,封装模拟数据以及模拟方法
const MockApi = (function () {
    // 模拟后端数据库
    const mockDB = {
        // 用户账号数据
        users: [
            { username: "admin", password: "123456", nickname: "管理员" }
        ]
    };

    // 模拟token存储，页面刷新会丢失；如需持久化可以写到localStorage
    let mockToken = null;

    // 模拟请求延迟
    const delay = function (ms = 300) {
        return new Promise(resolve => setTimeout(resolve, ms));
    };

    return {
        /**
         * 模拟登录接口
         * @param {Object} params {username,password}
         */
        login: async function (params) {
            await delay(600); // 模拟网络请求耗时
            const { username, password } = params;
            const user = mockDB.users.find(item => item.username === username && item.password === password);
            if (user) {
                mockToken = "mock_token_" + Date.now();
                // 也可以把token存入localStorage
                localStorage.setItem("token", mockToken);
                return {
                    code: 0,
                    msg: "登录成功",
                    data: {
                        token: mockToken,/* 登录成功返回给前端的令牌 */
                        user:{
                            username: user.username,/* 用户账号 */
                            nickname: user.nickname, /* 用户名 */
                            isRoot:true,/* 是否是超级管理员 */
                            perms:['user-add','user-del','user-import','dept-add','dept-del'] /* 当前用户的权限列表 */
                        }
                    }
                }
            } else {
                return {
                    code: -1,
                    msg: "账号或密码错误",
                    data: null
                }
            }
        },

        /**
         * 模拟退出登录接口
         */
        logout: async function () {
            await delay(200);
            mockToken = null;
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            return { code: 0, msg: "退出成功" }
        }
    }
})();