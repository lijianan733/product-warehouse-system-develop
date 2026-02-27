/**
 * Created by shirley on 2021/6/21.
 */
Ext.define('CGP.mmaterialprocess.processextinfo.store.ProcessExtInfoStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.processextinfo.model.ProcessExtInfoModel',
    pageSize:25,
    proxy: {
        url: mBomApiPath + 'api/eds/processExtInfoDescriptions',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    params: null,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})
