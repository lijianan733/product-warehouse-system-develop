/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.store.UProcessInstanceArgsConfigStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.model.UProcessInstanceArgsConfigModel',
    requires: ['CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.model.UProcessInstanceArgsConfigModel'],
    proxy: {
        type: 'uxrest',
        url: preApiPath + 'api/prepss/manager/uProcessInstanceArgsConfigs',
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
        this.callParent(arguments);
    }
})
