/**
 * @author xiu
 * @date 2024/1/31
 */
Ext.define('CGP.dynamicsizesmallversiontest.store.DynamicsizesmallversiontestStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.dynamicsizesmallversiontest.model.DynamicsizesmallversiontestModel',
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