/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.store.MMTToUMUConfigStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.model.MMTToUMUConfigModel',
    requires: ['CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.model.MMTToUMUConfigModel'],
    proxy: {
        type: 'uxrest',
        url: preApiPath + 'api/prepss/manager/mmu2umuConfigs',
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
