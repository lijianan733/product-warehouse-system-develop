Ext.define('CGP.mmaterialprocess.technology.view.techblock.store.TechBlockStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.technology.view.techblock.model.TechBlockModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/techblocks',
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
