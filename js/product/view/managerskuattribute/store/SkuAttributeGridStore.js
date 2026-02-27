Ext.define('CGP.product.view.managerskuattribute.store.SkuAttributeGridStore', {
    extend: 'Ext.data.Store',
    requires: ['CGP.product.view.managerskuattribute.model.SkuAttributeGridModel'],
    model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
    proxy: {
        type: 'attribute_version_rest',
        url: '',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    autoLoad: true,
    pageSize: 1000,
    groupField: 'isSku',
    constructor: function (config) {
        var me = this;
        me.proxy.url = adminPath + 'api/products/configurable/' + config.aimUrlId + '/skuAttributes';
        me.callParent(arguments);
    }

})
