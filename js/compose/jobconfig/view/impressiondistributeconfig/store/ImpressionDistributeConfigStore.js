/**
 * Created by nan on 2020/7/17.
 */
Ext.define("CGP.compose.jobconfig.view.impressiondistributeconfig.store.ImpressionDistributeConfigStore", {
    extend: 'Ext.data.Store',
    requires: ['CGP.compose.jobconfig.view.impressiondistributeconfig.model.ImpressionDistributeConfigModel'],
    model: 'CGP.compose.jobconfig.view.impressiondistributeconfig.model.ImpressionDistributeConfigModel',
    proxy: {
        type: 'uxrest',
        url: composingPath + '/jobDistributeConfigs/{jobDistributeConfigId}/impressionDistributeConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    autoLoad: true,
    params: null,
    constructor: function (config) {
        var me = this;
        if (config && config.jobDistributeConfigId) {
            me.proxy.url = composingPath + '/jobDistributeConfigs/' + config.jobDistributeConfigId + '/impressionDistributeConfigs';
        }
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }

});
