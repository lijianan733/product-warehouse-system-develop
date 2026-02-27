/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.define('CGP.materialproducedayssetting.store.ProduceBufferDaysSettingStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.materialproducedayssetting.model.ProduceBufferDaysSettingModel',
    pageSize: 1000,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'pagingmemory'
    },
    sorters: [
        {
            property: 'qtyFrom',
            direction: 'ASC'
        }
    ],
    data: [],
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})