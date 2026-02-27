Ext.define('Ext.ux.data.proxy.Rest', {
    extend: 'Ext.data.proxy.Rest',
    alias: 'proxy.uxrest',
    allowMerge: false,//是否允许合并接口请求下来的源数据

    /**
     * @cfg {Ext.ux.filter.Panel} filter 查询条件
     */
    /**
     * @cfg {bool} autoShowError 发生exception时自动显示错误休息
     */
    format: ''

    /* @override */,
    autoShowError: true,
    constructor: function (config) {
        var me = this;
        me.callParent([config]);
        //修改报错提示
        if (me.autoShowError) {
            me.on('exception', function (thisProxy, response, Operation, eOpts) {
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
                            message: '服务端服务错误，502'
                        }
                    });
                }
                /*else if (/^5\d+.$/.test(response.status)) {//处理5开头的错误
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
                        var message = '由于用户在http返回前关闭/取消，或者防火墙等原因，会造成http请求没有status信息。';
                        JSCaptureMessage(message, {
                            message: message,
                            level: level,
                            tags: tags,
                            extra: {
                                request: extra.request,
                                message: message
                            }
                        })
                    }
                } else {//其他200但是服务端处理的错误
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success == false) {
                        var responseMessage = responseText.data ? responseText.data.message : '请求接口：' + url + '失败';
                        var message = pageTitle + '页面中，' + responseMessage;
                        if (responseMessage == 'Access Denied') {
                            message = pageTitle + '页面中，' + '无权限请求该URL：' + url + '对应的资源';
                            level = 'info';
                            tags = {
                                clientUrl: location.href,
                                serverUrl: url,
                                httpStatusCode: response.status,
                                message: "Access Denied"
                            }
                        } else if (responseMessage == 'username or password not correct!') {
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

                }
                if (response.status != 401) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.data) {
                        Ext.Msg.alert(i18n.getKey('info'), i18n.getKey(responseText.data.message));
                    }
                }
            });
        }
    }
    /* @override 重写setReader，修改reader的几个Property参数 */,
    setReader: function (reader) {
        var me = this,
            needsCopy = true,
            current = me.reader;
        if (reader === undefined || typeof reader == 'string') {
            reader = {
                type: reader
            };
            needsCopy = false;
        }
        if (reader.isReader) {
            reader.setModel(me.model);
        } else {
            if (needsCopy) {
                reader = Ext.apply({}, reader);
            }
            Ext.applyIf(reader, {
                proxy: me,
                model: me.model,
                type: me.defaultReaderType,
                root: 'data.content',
                totalProperty: 'data.totalCount',
                messageProperty: 'data.message',
                successProperty: 'success'
            });
            reader = Ext.createByAlias('reader.' + reader.type, reader);
        }
        if (reader !== current && reader.onMetaChange) {
            reader.onMetaChange = Ext.Function.createSequence(reader.onMetaChange, this.onMetaChange, this);
        }
        me.reader = reader;
        return me.reader;
    },
    /**
     * 合并接口传回的所有数据
     */
    mergeDate: function (request) {
        var me = this;
        if (me.allowMerge && request.jsonData) {
            var record = request.records[0];
            var raw = record.raw || {};
            request.jsonData = Ext.Object.merge(raw, request.jsonData);
        }
    },
    /* @override 重写doRequest，处理filter中的查询条件 */
    doRequest: function (operation, callback, scope) {
        var me = this;
        var writer = this.getWriter(),
            filter = this.filter,
            attributeValues = this.attributeValues;
        var request = this.buildRequest(operation);
        if (operation.allowWrite()) {
            request = writer.write(request);
        }
        //合并接口里面所有返回数据
        me.mergeDate(request);
        //如果设置了filter控件，加入filter查询条件
        if (filter && Ext.isFunction(filter.getQuery) && operation.action === 'read') {
            var query = filter.getQuery();
            if (operation.sorters.length > 0)
                request.params.sort = this.encodeSorters(operation.sorters);
            if (Ext.isObject(query) || (Ext.isArray(query) && query.length > 0)) {
                request.params.filter = Ext.encode(query);
            }
        }
        if (attributeValues && Ext.isFunction(attributeValues.getQuery) && operation.action === 'read') {
            var attributeValuesQuery = attributeValues.getQuery();
            if (Ext.isObject(attributeValuesQuery) || (Ext.isArray(attributeValuesQuery) && attributeValuesQuery.length > 0)) {
                request.params.attributeValues = Ext.encode(attributeValuesQuery);
            }
        }
        Ext.apply(request, {
            binary: this.binary,
            headers: this.headers,
            timeout: this.timeout,
            scope: this,
            callback: this.createRequestCallback(request, operation, callback, scope),
            method: this.getMethod(request),
            disableCaching: false, // explicitly set it to false, ServerProxy handles caching
        });
        request.headers = request.headers || {};
        Ext.apply(request.headers, {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        });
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
        Ext.Ajax.request(request);
        return request;
    }
    /* @private 排序参数, 例如: Name ASC, Age DESC */,
    encodeSorters: function (sorters) {
        var length = sorters.length,
            sort = [],
            sorter, i;
        for (i = 0; i < length; i++) {
            sorter = sorters[i];
            sort[i] = {
                property: sorter.property,
                direction: sorter.direction
            };
        }

        return Ext.encode(sort);
    }

})
