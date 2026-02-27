/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.define('CGP.materialproducedayssetting.store.MaterialProduceDaysSettingStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.materialproducedayssetting.model.MaterialProduceDaysSettingModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: true,
    /* proxy: {
         type: 'uxrest',
         url: adminPath + 'api/materialProduceSetting/materials/${materialId}',
         reader: {
             type: 'json',
             root: 'data'
         }
},*/
    proxy: {
        type: 'pagingmemory'
    },
    data: [],
    constructor: function (config) {
        var me = this;
        if (config?.params) {
            me.proxy.extraParams = config.params;
        }
        if (config?.materialId) {
            me.proxy.url = adminPath + `api/materialProduceSetting/materials/${config.materialId}`;
        }
        me.callParent(arguments);
    }
})