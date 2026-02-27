/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.store.UMUInstanceStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.umuinstance.model.UMUInstanceModel',
    proxy: {
        type: 'uxrest',
        url: preApiPath + 'api/prepss/manager/umuInstances',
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
