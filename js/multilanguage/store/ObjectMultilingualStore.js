Ext.define("CGP.multilanguage.store.ObjectMultilingualStore", {
    extend: 'Ext.data.Store',
    model: "CGP.multilanguage.model.ObjectMultilingualModel",
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/objectMultilingConfigs',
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
        if (config && config.url) {
            me.proxy.url = config.url;
        }
        me.callParent(arguments);
    }
});