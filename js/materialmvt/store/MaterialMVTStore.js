/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.define("CGP.materialmvt.store.MaterialMVTStore", {
    extend: 'Ext.data.Store',
    model: "CGP.materialmvt.model.MaterialMVTModel",
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/materialMvts',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});