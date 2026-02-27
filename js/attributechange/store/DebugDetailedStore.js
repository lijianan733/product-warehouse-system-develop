/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.store.DebugDetailedStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.attributechange.model.DebugDetailedModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/attrsModifyOperations/{id}/attrOperations',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config) {
            const {attrsModifyOperationsId} = config;
            me.proxy.url = `${adminPath}api/attrsModifyOperations/${attrsModifyOperationsId}/attrOperations`;

            if (config.params) {
                me.proxy.extraParams = config.params;
            }
        }
        me.callParent(arguments);
    }
})