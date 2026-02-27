/**
 * Created by nan on 2020/2/14.
 */
Ext.define('CGP.mmaterialprocess.mbom.store.MMaterial', {
    extend: 'Ext.data.Store',
    require: 'CGP.mmaterialprocess.mbom.model.Material',
    model: 'CGP.mmaterialprocess.mbom.model.Material',
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/materials',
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
