var scripts = document.getElementsByTagName('script'),
    scriptSrc, match, p;
for (i = 0, ln = scripts.length; i < ln; i++) {
    scriptSrc = scripts[i].src;
    match = scriptSrc.match(/ux-all\.js.*/);
    if (match) {
        p = scriptSrc.substring(0, scriptSrc.length - match[0].length);
        break;
    }
}
Ext.Loader.setConfig({
    paths: {
        'CGP': p
    }
});


/*
 * 稳定后所有ux代码压缩到此文件中
 */
function getRelativePath(sRelative) {
    var sUrl = document.URL;
    sUrl = sUrl.replace(/^.*?\:\/\/[^\/]+/, "").replace(/[^\/]+$/, "");
    if (!sRelative) {
        return sUrl;
    }
    if (!/\/$/.test(sUrl)) {
        sUrl += "/";
    }
    if (/^\.\.\//.test(sRelative)) {
        var Re = new RegExp("^\\.\\.\\/"),
            iCount = 0;
        while (Re.exec(sRelative) != null) {
            sRelative = sRelative.replace(Re, "");
            iCount++;
        }
        for (var i = 0; i < iCount; i++) {
            sUrl = sUrl.replace(/[^\/]+\/$/, "");
        }
        if (sUrl == "") return "/";
        return sUrl + sRelative;
    }
    sRelative = sRelative.replace(/^\.\//, "");
    return sUrl + sRelative;
}

//发布版本
var cacheVersion = window.cacheVersion;
//var path = '/web/';
var path = (function () {
    /**
     * 自定义是否将收集的数据发到sentry
     * @returns {boolean}
     */
    window.shouldSendCallback = function (operationStack) {

        /*      return false;*/

        var clientUrl = '';
        var SeverUrl = '';
        if (operationStack.tags) {
            clientUrl = operationStack.tags.clientUrl || '';
            SeverUrl = operationStack.tags.serverUrl || '';
        } else {
            clientUrl = location.href;
        }
        var notSubmitListOfClient = [
            //写url路径,这个url指定的是本地发起请求的url，即不发送该地址页面为该url发起的请求的错误
            //正则表达式，或者准确的字符串url
            //如下：
            /*/authorityeffectrange\/+?/,
             /acprole\/+?/*/
            /(localhost)/,
            /(192.168.41.111)/
            /*
                        /(192.168.41.161:8080)/
            */
        ];
        var noSubmitListOfSever = [//写url路径,这个url指定的是将要请求的服务或资源的url，即不发送该请求地址为该url的错误
            /(192.168.26.112)/,
            /(192.168.26.161)/
        ];
        var errorStatusCode = [//过滤的错误状态码
            401
        ];
        //调试时，直接设置为false，不发送错误
        //return false;
        if (operationStack.hasOwnProperty('exception')) {//js报错
            var errorTypeMap = {
                SyntaxError: 'JavaScript 语法错误',
                ReferenceError: 'JavaScript 引用错误',
                RangeError: 'JavaScript 范围错误',
                TypeError: 'JavaScript 类型错误',
                URIError: 'JavaScript URL错误',
                EvalError: 'JavaScript eval()函数执行错误',
                Error: 'Error'
            };
            for (var i = 0; i < operationStack.exception.values.length; i++) {//代码错误，sentry中title是以type来展示，message为type+value
                var item = operationStack.exception.values[i];
                if (errorTypeMap.hasOwnProperty(item.type)) {//替换js原有的报错信息
                    var errorType = operationStack.exception.values[0].type;
                    var errorMessage = operationStack.exception.values[0].value;
                    item.type = errorType + ' : ' + errorMessage;
                    item.value = null;
                }
                if (item.type == 'Ext.Error') {//Ext封装的报错信息
                    item.type += '-' + item.value;
                }
                if (operationStack.exception.values[0].rawError.componentStack) {//组件的报错信息
                    item.type = '创建' + operationStack.exception.values[0].rawError.instanceNameStack[operationStack.exception.values[0].rawError.instanceNameStack.length - 1] + '失败';
                }
            }
            operationStack.extra.error = operationStack.extra.error || operationStack.exception.values[0].rawError.stack;//已经有设置了error属性的，不需要从错误栈中取出原始错误信息
        } else if (operationStack.tags) {//网络请求报错
            if (Ext.Array.contains(errorStatusCode, operationStack.tags.httpStatusCode)) {
                return false;
            }
        }
        var joinRegExp = function (patterns) {
            var sources = [],
                i = 0,
                len = patterns.length,
                pattern;
            for (; i < len; i++) {
                pattern = patterns[i];
                if (Object.prototype.toString.call(patterns[i]) === '[object String]') {
                    sources.push(pattern.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, '\\$1'));
                } else if (pattern && pattern.source) {
                    sources.push(pattern.source);
                }
            }
            return new RegExp(sources.join('|'), 'i');
        }
        notSubmitListOfClient = notSubmitListOfClient.length ? joinRegExp(notSubmitListOfClient) : false;
        if (!!notSubmitListOfClient.test && notSubmitListOfClient.test(clientUrl)) {//校验是否在不提交的路径中
            return false;
        }
        noSubmitListOfSever = noSubmitListOfSever.length ? joinRegExp(noSubmitListOfSever) : false;
        if (!!noSubmitListOfSever.test && noSubmitListOfSever.test(SeverUrl)) {//校验是否在不提交的路径中
            return false;
        }
        return true;
    };
    /**
     * 处理加载js文件报错,true表示在捕获阶段监听,false表示在冒泡阶段，在DOM3标准下，该事件无冒泡过程，蛋疼
     */
    window.addEventListener('error', function (err) {
        //没法处理img元素上自定义的监听的冲突
        if (err.target.src) {
            var message = null;
            var level = 'error';
            if (/\.js/.test(err.target.src)) {
                message = '加载文件时，找不到指定文件：' + err.target.src;
                // JSCaptureMessage(message, {
                //     message: message,
                //     level: level,
                //     tags: {
                //         clientUrl: location.href,
                //         serverUrl: err.target.src,
                //         httpStatusCode: 404
                //     },
                //     extra: {
                //         'url': err.target.src
                //     }
                // })
            } else {
                //暂时忽略全局的图片报错的监听
                /*       message = '找不到指定图片';
                 level = 'warning';
                 JSCaptureMessage(message, {
                 message: message,
                 level: level,
                 tags: {
                 url: location.href,
                 httpStatusCode: 404
                 },
                 extra: {
                 'url': err.target.src
                 }
                 })*/
            }
        }
    }, true);
    /**
     * 加载一个iframe时，如果src报错记录报错信息，发送到sentry
     * 如果正常，就添加事件处理
     *
     */
    window.showOpenNewIframeError = function () {
        var iframeId = this.event.target.id;
        var tabId = iframeId.split('tabs_iframe_')[1];
        var tabs = top.Ext.getCmp('tabs');
        var tab = tabs.getComponent(tabId);
        var origin = tab ? tab.origin : null;
        var pageTitle = JSGetCurrentIframeTitle();
        console.log(iframeId);
        var newIframeWindow = window.frames[iframeId].contentWindow;
        newIframeWindow.iframeId = tabId;
        if (newIframeWindow.document.title == "404 Not Found") {
            // JSCaptureMessage('使用src:' + window.frames[iframeId].src + '创建iframe时，无法找到' + pageTitle + '页面', {
            //     message: '使用src:' + window.frames[iframeId].src + '创建iframe时，无法找到' + pageTitle + '页面',
            //     level: 'error',
            //     tags: {
            //         clientUrl: origin,
            //         serverUrl: window.frames[iframeId].src,
            //         httpStatusCode: 404
            //     },
            //     extra: {
            //         'http': window.frames[iframeId].src
            //     }
            // })
        } else {
            console.log(newIframeWindow.iframeId + '_addListeners');
            newIframeWindow.addEventListener("message", function (event) {
                var eventData = event.data;
                if (eventData.targetIframeId == this.iframeId && !Ext.isEmpty(this.iframeId) || eventData.targetIframeId == 'all') {
                    console.log(this.iframeId + '___收到');
                    console.log(eventData);
                    //如果有对应处理旧处理下
                    this?.iframeMessageHandle ? this.iframeMessageHandle(eventData.data) : null;
                }
            });
        }
    }
    /**
     * 获取cookie中的用户id，email
     * @returns {{}}
     */
    window.getUserIDAndEmail = function () {
        var userString = Ext.util.Cookies.get('user');
        var user = {};
        var result = {};
        if (userString) {
            user = Ext.JSON.decode(userString);
            result.userId = user.userId;
            result.email = user.email;
        }
        return result;
    }
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + 'css/common.css' + '?v=' + cacheVersion + '"></link>');
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + 'css/stepbar.css' + '?v=' + cacheVersion + '"></link>');
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + 'css/stepbarv2.css' + '?v=' + cacheVersion + '"></link>');
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + '../../viewer/css/viewer.css' + '?v=' + cacheVersion + '"></link>');

    document.write('<script type="text/javascript" charset="UTF-8" src="' +
        p + 'path.js' + '?v=' + cacheVersion + '"></script>');
    document.write('<script type="text/javascript" charset="UTF-8" src="' +
        p + 'config.js' + '?v=' + cacheVersion + '"></script>');
    document.write('<script type="text/javascript" charset="UTF-8" src="' +
        p + '../../raven/cycle.js' + '?v=' + cacheVersion + '"></script>');
    document.write('<script type="text/javascript" charset="UTF-8" src="' +
        p + '../../raven/raven.js' + '?v=' + cacheVersion + '"></script>');
    document.write('<script>Raven.config(window.sentryUrl,' +
        '{"user": getUserIDAndEmail(),shouldSendCallback:shouldSendCallback,ignoreErrors: ["token无效！"],autoBreadcrumbs:{"console":false}}).install();</script>');
    document.write('<script type="text/javascript" charset="UTF-8" src="' +
        p + 'combined.js' + '?v=' + cacheVersion + '"></script>');
    document.write('<script type="text/javascript" charset="UTF-8" src="' +
        p + '../../exclusive/js/websiteInit.js' + '?v=' + cacheVersion + '"></script>');


    // 使用PNotitf
    document.write('<script type="text/javascript" charset="UTF-8" src="' +
        p + '../../pnotify/PNotify.js' + '?v=' + cacheVersion + '"></script>');
    document.write('<script type="text/javascript" charset="UTF-8" src="' +
        p + '../../pnotify/dist/PNotifyMobile.js' + '?v=' + cacheVersion + '"></script>');
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + '../../pnotify/dist/PNotify.css' + '?v=' + cacheVersion + '"></link>');
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + '../../pnotify/dist/PNotifyMobile.css' + '?v=' + cacheVersion + '"></link>');
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + '../../pnotify/dist/Material.css' + '?v=' + cacheVersion + '"></link>');
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + '../../pnotify/dist/BrightTheme.css' + '?v=' + cacheVersion + '"></link>');
    document.write('<link rel="stylesheet" type="text/css" href="' +
        p + '../../pnotify/dist/Angeler.css' + '?v=' + cacheVersion + '"></link>');


    p = p.substring(0, p.length - 'clientlibs/extjs/ux/'.length);
    if (/^\.\./.test(p)) {
        p = getRelativePath(p);
    }
    return p;

})();
Ext.data.Types.ARRAY = {
    //设定模型中的array类型，该类没值时默认为[]
    convert: function (v, data) {
        if (Ext.isArray(v)) {
            return v;
        } else {
            return [];
        }
    },
    sortType: Ext.data.SortTypes.null,
    type: 'array'
};
Ext.data.Types.OBJECT = {
    //设定模型中的object类型，该类型没值时默认为null
    convert: function (v, data) {
        if (typeof v === 'object') {
            return v;
        } else {
            return null
        }
    },
    sortType: Ext.data.SortTypes.null,
    type: 'object'
};

Ext.data.Types.STRING = {
    convert: function (v) {
        var defaultValue = this.useNull ? null : '';
        if (this.useNull == true && v == '') {
            return null;
        } else {
            return (v === undefined || v === null) ? defaultValue : String(v);
        }
    },
    sortType: Ext.data.SortTypes.asUCString,
    type: 'string'
};

Ext.Loader.setConfig({
    enabled: true,
    disableCachingParam: 'v',
    cacheVersion: cacheVersion,
    paths: {
        'CGP': path + 'js'
    }
});

//这里的代码在js加载前执行
var i18n = Ext.create("Ext.ux.util.ResourceInit");
//Ext.Loader.setPath('CGP', path + 'js');
