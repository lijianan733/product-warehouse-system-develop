/**
 * Created by nan on 2018/6/28.
 */

Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.store.ProductStore', {
    extend: 'Ext.data.Store',
    fields: [
        '_id', 'sku','name'
    ],
    remoteSort: true,
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: adminPath + "api/products/list",
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    params: null,
    constructor: function (config) {
        var me = this;
        if (config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    },
    autoLoad: true

});