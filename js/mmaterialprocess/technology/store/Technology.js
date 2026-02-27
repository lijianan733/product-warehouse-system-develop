Ext.define('CGP.mmaterialprocess.technology.store.Technology', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.technology.model.Technology',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/technologies',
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
});
