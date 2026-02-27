/**
 * @Description:
 * @author nan
 * @date 2023/4/26
 */
Ext.define('CGP.mmaterialprocess.mrpmaterialinfo.store.MrpMaterialInfoStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mrpmaterialinfo.model.MrpMaterialInfoModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/mrpMaterialInfos',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    sorters: [{
        property: '_id',
        direction: 'DESC'
    }],
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})
