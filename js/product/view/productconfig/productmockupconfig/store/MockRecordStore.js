/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.store.MockRecordStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.productconfig.productmockupconfig.model.MockRecordModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: true,
    sorters: [
        {
            property: 'createdDate',
            direction: 'DESC'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/mockupImageGenerateRecords',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})