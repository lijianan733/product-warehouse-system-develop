/**
 * Created by nan on 2019/1/16.
 */
Ext.define("CGP.product.view.bothwayattributepropertyrelevanceconfig.store.Attribute", {
    extend: 'Ext.data.Store',
    model: "CGP.product.view.bothwayattributepropertyrelevanceconfig.model.Attribute",
    proxy: {
        type: 'attribute_version_rest',
        url: adminPath + 'api/products/configurable/{productId}/skuAttributes',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        me.proxy.url = adminPath + 'api/products/configurable/' + config.productId + '/skuAttributes';
        me.callParent(arguments);
    }

});