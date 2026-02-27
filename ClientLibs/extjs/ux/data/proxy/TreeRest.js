/**
 * 使treestore接受自定义url加载树结构
 * url示例： 'api/admin/{id}/children'
 */
Ext.define('Ext.ux.data.proxy.TreeRest', {
    extend: 'Ext.data.proxy.Rest',
    alias: 'proxy.treerest',
    appendId: true,
    headers: {
        Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
    },
    constructor: function (config) {
        var me = this;
        //添加统一格式报错处理
        me.listeners = {
            'exception': function (thisProxy, response, Operation, eOpts) {
                var pageTitle = JSGetCurrentIframeTitle();
                var httpStatusInfo = {
                    401: '当前请求需要用户验证',
                    403: '服务器已经理解请求，但是拒绝执行它',
                    404: '请求的资源未被在服务器上发现',
                    405: '请求行中指定的请求方法不能被用于请求相应的资源',
                    408: '请求超时'
                };
                var url = Operation.request.proxy.url.split('?')[0];
                var tags = {
                    clientUrl: location.href,
                    serverUrl: url,
                    httpStatusCode: response.status
                };
                var method = Operation.request.method;
                var level = 'error';
                var extra = {
                    request: {
                        binary: Operation.request.binary,
                        disableCaching: Operation.request.disableCaching,
                        headers: Operation.request.headers,
                        method: Operation.request.method,
                        params: Operation.request.jsonData,
                        timeout: Operation.request.timeout,
                        url: Operation.request.url
                    },
                    response: response.responseText
                };
                if (response.status == 400) {//400为debug，其他状态为error
                    level = 'warning'
                } else if (response.status == 401) {
                    var message = '登录凭证无效，请重新登录！';
                    response.responseText = Ext.JSON.encode({
                        data: {
                            message: message
                        }
                    });
                } else if (response.status == 404) {
                    var message = '服务器中无法找到指定接口。';
                    extra.response = JSON.stringify({
                        data: {
                            message: message
                        }
                    });
                    JSCaptureMessage(message, {
                        message: message,
                        level: level,
                        tags: tags,
                        extra: extra
                    })
                    response.responseText = extra.response;
                } else if (/^4\d+.$/.test(response.status)) {//处理其他4开头的错误
                    var message = '客户端请求数据错误';
                    level = 'warning';
                    JSCaptureMessage(message, {
                        message: message,
                        level: level,
                        tags: tags,
                        extra: extra
                    })
                    response.responseText = Ext.JSON.encode({
                        data: {
                            message: message
                        }
                    });
                } else if (response.status == 502) {//处理5开头的错误  /^5\d+.$/.test(response.status)
                    var message = '服务端服务错误,502';
                    level = 'error';
                    JSCaptureMessage(message, {
                        message: message,
                        level: level,
                        tags: tags,
                        extra: extra
                    })
                    response.responseText = Ext.JSON.encode({
                        data: {
                            message: message
                        }
                    });
                }/* else if (/^5\d+.$/.test(response.status)) {//处理5开头的错误
                    var message = '服务端服务错误';
                    level = 'debug';
                    JSCaptureMessage(message, {
                        message: message,
                        level: level,
                        tags: tags,
                        extra: extra
                    })
                }*/ else if (response.status == 0) {
                    level = 'info';
                    if (response.timedout) {//这是请求超时的处理
                        JSCaptureMessage('请求超时', {
                            message: '请求超时',
                            level: level,
                            tags: tags,
                            extra: {
                                request: extra.request,
                                message: '向' + url + '发送' + method + '请求，请求超时'
                            }
                        })
                        response.responseText = JSON.stringify({
                            data: {
                                message: '请求超时'
                            }
                        });
                    } else {
                        level = 'info';
                        JSCaptureMessage('由于用户在http返回前关闭/取消，或者防火墙等原因，会造成http请求没有status信息。', {
                            message: '由于用户在http返回前关闭/取消，或者防火墙等原因，会造成http请求没有status信息。',
                            level: level,
                            tags: tags,
                            extra: {
                                request: extra.request,
                                message: '由于用户在http返回前关闭/取消，或者防火墙等原因，会造成http请求没有status信息。'
                            }
                        })
                    }
                } else {
                    var responseText = Ext.JSON.decode(response.responseText);
                    var responseMessage = responseText.data ? responseText.data.message : '请求接口：' + url + '失败';
                    var message = pageTitle + '页面中，' + responseMessage;
                    if (responseText.data.message == 'Access Denied') {
                        message = pageTitle + '页面中，' + '无权限请求该URL：' + url + '对应的资源';
                        level = 'info';
                        tags = {
                            clientUrl: location.href,
                            serverUrl: url,
                            httpStatusCode: response.status,
                            message: "Access Denied"
                        }
                    } else if (responseText.data.message == 'username or password not correct!') {
                        message = 'username or password not correct!';
                        level = 'info';
                        tags = {
                            clientUrl: location.href,
                            serverUrl: url,
                            httpStatusCode: response.status,
                            message: "Access Denied"
                        }
                    }
                    JSCaptureMessage(i18n.getKey(message), {
                        message: message,
                        level: level,
                        tags: tags,
                        extra: extra
                    })
                }
                if (response.status != 401) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.data) {
                        Ext.Msg.alert(i18n.getKey('info'), i18n.getKey(responseText.data.message));
                    }
                }
            }
        };
        me.callParent(arguments);
    },
    buildUrl: function (request) {
        var me = this,
            operation = request.operation,
            records = operation.records || [],
            record = records[0],
            proxy = request.proxy,
            format = me.format,
            url = me.getUrl(request),
            id = record?.get(me.idParam) || record?.getId() || operation.idParam || operation.id;

        if (me.appendId && me.isValidId(id)) {
            //重新组装url，替换相应参数
            var isRepeat = proxy.isRepeat;
            if (!Ext.isEmpty(isRepeat) && isRepeat) {
                var idArray = id.split('-');
                var realId = idArray[idArray.length - 1];
                url = url.replace(/[{][a-zA-z]+[}]/, realId);
            } else {
                url = url.replace(/[{][a-zA-z]+[}]/, id);
            }
        }
        if (format) {
            if (!url.match(/\.$/)) {
                url += '.';
            }

            url += format;
        }
        request.url = url;
        return request.url;
    },
    doRequest: function (operation, callback, scope) {
        var me = this;
        var filter = this.filter;
        var request = this.buildRequest(operation);
        //如果设置了filter控件，加入filter查询条件
        if (filter && Ext.isFunction(filter.getQuery) && operation.action === 'read') {
            var query = filter.getQuery();
            if (operation.sorters.length > 0)
                request.params.sort = this.encodeSorters(operation.sorters);
            if (Ext.isObject(query) || (Ext.isArray(query) && query.length > 0)) {
                request.params.filter = Ext.encode(query);
            }
        }
        var request = me.callParent(arguments);
        //添加监听
        JSCaptureBreadcrumb(
            '向' + request.proxy.url.split('?')[0] + '发送' + request.method + '请求',
            request.method,
            {
                action: request.action,
                binary: request.binary,
                callback: request.callback,
                url: request.url,
                disableCaching: request.disableCaching,
                failure: request.failure,
                method: request.method,
                params: request.params,
                records: request.records,
                timeout: request.timeout
            }
        );
    }

});
