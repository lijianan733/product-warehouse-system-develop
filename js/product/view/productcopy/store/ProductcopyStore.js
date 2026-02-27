/**
 * @author xiu
 * @date 2023/12/11
 */
Ext.define('CGP.product.view.productcopy.store.ProductcopyStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.productcopy.model.ProductcopyModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/colors',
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