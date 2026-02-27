/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.workingunitfeature.store.WorkingUnitFeatureStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.workingunitfeature.model.WorkingUnitFeatureModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/workingUnitCharacters',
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
