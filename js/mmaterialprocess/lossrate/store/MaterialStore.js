/**
 * Created by nan on 2021/7/2
 * 这里使用旧的物料查询接口，新的是用DTO接口，有category信息
 * 但新建接口无includeId过滤，且这里不需要这些信息
 *
 */
Ext.define('CGP.mmaterialprocess.lossrate.store.MaterialStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.lossrate.model.MaterialModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/materials',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})