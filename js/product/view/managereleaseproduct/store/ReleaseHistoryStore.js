/**
 * @Description:
 * @author nan
 * @date 2025/1/14
 */
Ext.Loader.syncRequire([
    'CGP.product.view.managereleaseproduct.model.ReleaseHistoryModel'
])
Ext.define("CGP.product.view.managereleaseproduct.store.ReleaseHistoryStore", {
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.managereleaseproduct.model.ReleaseHistoryModel',
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productReleaseHistories',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    params: null,
    sorters: [{
        property: 'operatorDate',
        direction: 'desc'
    }],
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});
