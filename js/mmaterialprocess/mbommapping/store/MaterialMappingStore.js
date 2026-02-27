/**
 * Created by nan on 2019/4/22.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.store.MaterialMappingStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbommapping.model.MaterialMappingModel',
    requires: ['CGP.mmaterialprocess.mbommapping.model.MaterialMappingModel'],
    autoLoad: true,
    proxy: {
        url: mBomApiPath + 'api/eds/materialMapping',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    params: null,
    constructor: function (config) {
        var me = this;
        if (config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})
