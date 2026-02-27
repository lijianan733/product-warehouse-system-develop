/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.character.processmanufactureinfo.store.ProcessManufactureInfoStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.character.processmanufactureinfo.model.ProcessManufactureInfoModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/processManufactureInfos',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    sorters: [{
        property: 'modifiedDate',
        direction: 'DESC'
    }],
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
