/**
 * @Description:
 * @author nan
 * @date 2023/4/26
 */
Ext.define("CGP.mmaterialprocess.mbom.view.mrpmaterialrelation.store.MrpMaterialRelationStore", {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.mrpmaterialrelation.model.MrpMaterialRelationModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/mrpMaterialRelationships',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});