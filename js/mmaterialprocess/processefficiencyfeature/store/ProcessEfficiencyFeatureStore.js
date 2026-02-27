/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.processefficiencyfeature.store.ProcessEfficiencyFeatureStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.processefficiencyfeature.model.ProcessEfficiencyFeatureModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/processEfficiencyCharacters',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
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
