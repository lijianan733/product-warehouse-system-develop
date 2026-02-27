/**
 * Created by nan on 2019/2/13.
 * 动态改变tree中子节点数据的来源，以多接口为数据来源，混合组合tree
 * anotherUrl:子节点的数据来源
 * anotherFilter:子节点对应的anotherUrl对应的过滤参数
 */
Ext.define('Ext.ux.data.proxy.UxMixTreeRest', {
        extend: 'Ext.ux.data.proxy.TreeRest',
        alias: 'proxy.uxmixtreerest',
        appendId: true,
        anotherUrl: null,//获取其他数据来源的url
        anotherFilter: null,//自定义的另一来源数据的过滤参数
        /**
         * 修改发送请求资源的url
         * @param request
         * @returns {*}
         */
        buildUrl: function (request) {
            var me = this,
                operation = request.operation,
                records = operation.records || [],
                record = records[0],
                proxy = request.proxy,
                format = me.format,
                id = record ? record.getId() : operation.id;
            //改变子节点的数据源指向
            var url = id == 'root' ? me.getUrl(request) : me.anotherUrl;
            if (me.appendId && me.isValidId(id)) {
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
            Ext.apply(request.headers, {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            });
            request.url = url;
            return request.url;
        },
        /**
         * 在组装完request请求后，修改其过滤参数
         * @param operation
         * @returns {Ext.data.Request}
         */
        buildRequest: function (operation) {
            var me = this,
                params = operation.params = Ext.apply({}, operation.params, me.extraParams),
                request;
            Ext.applyIf(params, me.getParams(operation));
            if (operation.id !== undefined && params[me.idParam] === undefined) {
                params[me.idParam] = operation.id;
            }
            request = new Ext.data.Request({
                params: params,
                action: operation.action,
                records: operation.records,
                operation: operation,
                url: operation.url,
                proxy: me
            });
            request.url = me.buildUrl(request);
            if (operation.id != 'root') {
                me.beforeDoRequest(request);
            }
            operation.request = request;
            return request;
        },
        /**
         *修改过滤参数
         */
        beforeDoRequest: function (request) {
            var me = this;
            delete request.params.filter;
            request.params.filter = Ext.apply({}, me.anotherFilter);
            return request
        }
    }
)