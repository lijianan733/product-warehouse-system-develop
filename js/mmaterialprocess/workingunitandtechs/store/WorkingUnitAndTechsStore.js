/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.workingunitandtechs.store.WorkingUnitAndTechsStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.workingunitandtechs.model.WorkingUnitAndTechsModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/workingunitandtechsconfig',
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
