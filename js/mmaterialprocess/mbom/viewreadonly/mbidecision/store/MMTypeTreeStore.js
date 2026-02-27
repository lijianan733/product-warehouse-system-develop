/**
 * Created by nan on 2019/3/21.
 */
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.store.MMTypeTreeStore', {
    extend: 'Ext.data.TreeStore',
    model: 'CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.model.MMTypeTreeModel',
    requires: 'CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.model.MMTypeTreeModel',
    autoLoad: true,
    pageSize: 25,
    nodeParam: '_id',
    root: {
        _id: 'root',
        name: ''
    },
    proxy: {
        type: 'treerest',
        url: mBomApiPath + 'api/eds/materials/{id}/mbiDecision/children',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        reader: {
            type: 'json',
            root: 'data'
        },
        buildUrl: function (request) {
            var me = this,
                operation = request.operation,
                records = operation.records || [],
                record = records[0],
                proxy = request.proxy,
                format = me.format,
                url = me.getUrl(request),
                id = operation.materialId;//改变获取id的方式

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
            //添加token
            Ext.apply(request.headers, {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            });
            request.url = url;
            return request.url;
        }
    },
    materialId: null,//记录物料的id
    params: null,
    constructor: function (config) {
        var me = this;
        if (config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);

    }
})
