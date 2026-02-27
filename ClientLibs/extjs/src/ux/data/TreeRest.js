/**
 * 使treestore接受自定义url加载树结构
 * url示例： 'api/admin/{id}/children'
 */
Ext.define('Ext.ux.data.proxy.TreeRest', {
    extend: 'Ext.data.proxy.Rest',
    alias: 'proxy.treerest',

    buildUrl: function(request) {
        var me        = this,
            operation = request.operation,
            records   = operation.records || [],
            record    = records[0],
            format    = me.format,
            url       = me.getUrl(request),
            id        = record ? record.getId() : operation.id;

        if (me.appendId && me.isValidId(id)) {
            //重新组装url，替换相应参数
            url = url.replace(/[{][a-zA-z]+[}]/,id);

        }

        if (format) {
            if (!url.match(/\.$/)) {
                url += '.';
            }

            url += format;
        }

        request.url = url;

        return me.callParent(arguments);
    },
    initComponent: function(){
        var me = this;
        me.callParent(arguments);
    }

});