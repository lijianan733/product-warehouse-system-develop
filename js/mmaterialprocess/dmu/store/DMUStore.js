/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.dmu.store.DMUStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.dmu.model.DMUModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/management/dmu',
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
