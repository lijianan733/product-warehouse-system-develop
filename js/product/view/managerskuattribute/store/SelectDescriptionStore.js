/**
 * @author xiu
 * @date 2023/12/09
 */
Ext.define("CGP.product.view.managerskuattribute.store.SelectDescriptionStore", {
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.managerskuattribute.model.SelectDescriptionModel',
    autoLoad: true,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productDescriptionAttributes/versionedProductAttributes/{versionedAttributeId}/attributes/addable',
        reader: {
            type: 'json',
            root: "data.content"
        }
    },
    constructor: function (config) {
        var me = this,
            {versionedAttributeId} = config;
        if (versionedAttributeId) {
            me.proxy.url = adminPath + `api/productDescriptionAttributes/versionedProductAttributes/${versionedAttributeId}/attributes/addable`;
        }
        me.callParent(arguments);
    }
});