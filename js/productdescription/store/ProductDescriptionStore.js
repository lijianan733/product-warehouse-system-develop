Ext.define("CGP.productdescription.store.ProductDescriptionStore", {
    extend: 'Ext.data.Store',
    model: "CGP.productdescription.model.ProductDescriptionModel",
    proxy: {
        type: 'attribute_version_rest',
        url: adminPath + 'api/productDescriptions',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    params: null,
    sorters: [{
        property: '_id',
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