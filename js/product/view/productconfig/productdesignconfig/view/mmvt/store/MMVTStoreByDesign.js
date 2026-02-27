/**
 * @Description:
 * @author nan
 * @date 2024/3/1
 */
Ext.define("CGP.product.view.productconfig.productdesignconfig.view.mmvt.store.MMVTStoreByDesign", {
    extend: 'Ext.data.Store',
    model: "CGP.product.view.productconfig.productdesignconfig.view.mmvt.model.MmvtModel",
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/materialMvts/productConfigDesign/{productConfigDesignId}/all',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    pageSize: 1000,
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        if (config.designId) {
            me.proxy.url = adminPath + `api/materialMvts/productConfigDesign/${config.designId}/all`;
        }
        me.callParent(arguments);
    }
});