/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.store.MockuptemplateLayersStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.productconfig.productmockupconfig.model.MockuptemplateLayersModel',
    pageSize: 10000,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: mockupPath + 'api/mockupTemplates',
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