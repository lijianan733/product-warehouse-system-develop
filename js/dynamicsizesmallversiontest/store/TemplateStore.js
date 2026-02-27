/**
 * @author xiu
 * @date 2024/1/31
 */
Ext.define('CGP.dynamicsizesmallversiontest.store.TemplateStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.dynamicsizesmallversiontest.model.TemplateModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: DSServerPath + 'api/templates',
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