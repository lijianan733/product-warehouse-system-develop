/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.umu.store.UMUStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.umu.model.UMUModel',
    proxy: {
        type: 'uxrest',
        url: preApiPath + 'api/prepss/manager/umus',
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
