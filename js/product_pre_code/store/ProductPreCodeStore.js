/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_pre_code.store.ProductPreCodeStore", {
    extend: 'Ext.data.Store',
    model: "CGP.product_pre_code.model.ProductPreCodeModel",
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/attributeValueMD5PreCode/list',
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