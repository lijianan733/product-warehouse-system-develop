/**
 * Created by nan on 2020/6/23.
 */
Ext.define("CGP.compose.jobconfig.view.impressiondistributeconfig.store.JobDistributeConfigStore", {
    extend: 'Ext.data.Store',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'impressions',
            type: 'array'
        },
        {
            name: 'jobConfigId',
            type: 'string'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/jobDistributeConfigs',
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
