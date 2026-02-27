/**
 * Created by nan on 2019/6/12.
 */
Ext.define('CGP.compose.pageconfig.store.PageConfigStore', {
    extend: 'Ext.data.Store',
    require: ['CGP.compose.pageconfig.model.PageConfigModel'],
    model: 'CGP.compose.pageconfig.model.PageConfigModel',
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/pageConfigs',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    params: null,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    },
    autoLoad: true
})
