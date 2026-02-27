/**
 * @Description:动态参数
 * @author nan
 * @date 2024/1/23
 */
Ext.define("CGP.dyparams.model.DyParameterStore", {
    extend: 'Ext.data.Store',
    requires: ["CGP.dyparams.model.DyParameterModel"],
    model: "CGP.dyparams.model.DyParameterModel",
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/parameterizedConfigs',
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
