/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.store.MockUpConfigStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.productconfig.productmockupconfig.model.MockUpConfigModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: true,
    sorters: [
        {
            property: 'sortOrder',
            direction: 'ASC'
        },
        {
            property: '_id',
            direction: 'ASC'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/mockupGenerateConfigs',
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