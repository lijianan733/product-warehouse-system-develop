/**
 * Created by nan on 2020/6/23.
 */
Ext.define("CGP.compose.jobconfig.store.JobConfigStore", {
    extend: 'Ext.data.Store',
    model: "CGP.compose.jobconfig.model.JobConfigModel",
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/jobConfigs',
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

});
