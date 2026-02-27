/**
 * @Description:
 * @author nan
 * @date 2024/8/2
 */
Ext.Loader.syncRequire([
    'CGP.compose.dspagetemplatequickcreate.model.Model'
]);
Ext.define("CGP.compose.dspagetemplatequickcreate.store.Store", {
    extend: 'Ext.data.Store',
    autoLoad: true,
    model: "CGP.compose.dspagetemplatequickcreate.model.Model",
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/record/suitBuild',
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
});
