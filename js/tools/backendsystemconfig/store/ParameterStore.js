/**
 * @Description:后台的系统配置参数
 * @author nan
 * @date 2024/6/25
 */
Ext.define('CGP.tools.backendsystemconfig.store.ParameterStore', {
    extend: 'Ext.data.Store',
    requires: ['CGP.tools.backendsystemconfig.model.ParameterModel'],
    model: 'CGP.tools.backendsystemconfig.model.ParameterModel',
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/commonproperties',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoSync: true,//允许自动保存
    autoLoad: true,
    params: null,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});
