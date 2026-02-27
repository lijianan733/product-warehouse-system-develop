/**
 * @Description:产品同步的历史记录
 * @author nan
 * @date 2024/6/25
 */
Ext.define('CGP.tools.productsynclog.store.ProductSyncLogStore', {
    extend: 'Ext.data.Store',
    requires: ['CGP.tools.productsynclog.model.ProductSyncLogModel'],
    model: 'CGP.tools.productsynclog.model.ProductSyncLogModel',
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productsyncprogresses',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    params: null,
    sorters: [{
        property: 'createdDate',
        direction: 'DESC'
    }],
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});
