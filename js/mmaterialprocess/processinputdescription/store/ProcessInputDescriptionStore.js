/**
 * Created by nan on 2021/12/1.
 */
Ext.define('CGP.mmaterialprocess.processinputdescription.store.ProcessInputDescriptionStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.processinputdescription.model.ProcessInputDescriptionModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/processInputDescriptions',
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
