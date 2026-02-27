Ext.define('CGP.productiondaysetting.store.ProductionDaySettingStore', {
    extend: 'Ext.data.Store',
    require:['CGP.productiondaysetting.model.ProductionDaySettingMode'],
    model:'CGP.productiondaysetting.model.ProductionDaySettingMode',
    pageSize: 25,
    proxy: {
        type: 'attribute_version_rest',
        url: adminPath + 'api/productiondayconfigs',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    remoteSort: true,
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