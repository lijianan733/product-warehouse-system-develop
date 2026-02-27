/**
 * @author xiu
 * @date 2025/2/11
 */
Ext.define('CGP.verifypdf.store.VerifypdfStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.verifypdf.model.VerifypdfModel',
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