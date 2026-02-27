Ext.define("CGP.productattributeversion.store.ProductAttributeVersionStore", {
    extend: 'Ext.data.Store',
    model: "CGP.productattributeversion.model.ProductAttributeVersionModel",
    remoteSort: 'true',
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/versionProductAttributes',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    params: null,
    sorters: [{
        property: 'version',
        direction: 'ASC'
    }],
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});