/**
 * Created by nan on 2019/5/17.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.store.GenerateProcessStore', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    model: 'CGP.mmaterialprocess.mbom.view.generateprocess.model.GenerateProcessModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath+'api/optionalProcesses',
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

    }
})
