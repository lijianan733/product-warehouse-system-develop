/**
 * Created by nan on 2021/7/5，
 * 存一份到sessionStorey
 */

Ext.define('Ext.ux.override.Cookies', {
    override: 'Ext.util.Cookies',
    get: function (name) {
        var me = this;
        var queryParamToken = JSGetQueryString('token');
        //有外部传入token时，拿外部的token
        if (queryParamToken && name == 'token') {
            return queryParamToken;
        } else {
            //优先从sessionStorage里面拿数据
            var getValueByCookie = function () {
                var arg = name + "=",
                    alen = arg.length,
                    clen = document.cookie.length,
                    i = 0,
                    j = 0;

                while (i < clen) {
                    j = i + alen;
                    if (document.cookie.substring(i, j) == arg) {
                        return me.getCookieVal(j);
                    }
                    i = document.cookie.indexOf(" ", i) + 1;
                    if (i === 0) {
                        break;
                    }
                }
                return null;
            }
            //拿cookie
            return sessionStorage[name] || getValueByCookie();
        }
    },
    set: function (name, value) {
        var argv = arguments,
            argc = arguments.length,
            expires = (argc > 2) ? argv[2] : null,
            path = (argc > 3) ? argv[3] : '/',
            domain = (argc > 4) ? argv[4] : null,
            secure = (argc > 5) ? argv[5] : false;

        document.cookie = name + "=" + escape(value) + ((expires === null) ? "" :
            ("; expires=" + expires.toGMTString())) + ((path === null) ? "" :
            ("; path=" + path)) + ((domain === null) ? "" :
            ("; domain=" + domain)) + ((secure === true) ? "; secure" : "");
        //
        //处理对应sessionStorage
        sessionStorage[name] = value;

    },

    clear: function (name, path) {
        if (this.get(name)) {
            path = path || '/';
            document.cookie = name + '=' + '; expires=Thu, 01-Jan-70 00:00:01 GMT; path=' + path;
            //处理对应sessionStorage
            delete sessionStorage[name];
        }
    },
})
