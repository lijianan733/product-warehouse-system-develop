/**
 * @author nan
 * @date 2025/8/18
 * @description TODO
 */
Ext.define('CGP.product.view.productconfig.productviewconfig.view.navigationV4.store.ResourceStore', {
    extend: 'Ext.data.Store',
    fields: [
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'values',
            type: 'array'
        }
    ],
    autoLoad: true,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/languageResources/tables',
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