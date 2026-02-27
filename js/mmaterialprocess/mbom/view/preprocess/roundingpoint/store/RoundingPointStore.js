/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.store.RoundingPointStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.model.RoundingPointModel',
    requires: ['CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.model.RoundingPointModel'],
    proxy: {
        type: 'uxrest',
        url: preApiPath + 'api/prepss/manager/roundPointConfigs',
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
