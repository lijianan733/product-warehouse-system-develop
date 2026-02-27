/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.store.MaterialModifyOpertionsStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.attributechange.model.MaterialModifyOpertionsModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/configConflictRecords',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config) {
            if (config.params) {
                me.proxy.extraParams = config.params;
            }
        }
        me.callParent(arguments);
    }
})