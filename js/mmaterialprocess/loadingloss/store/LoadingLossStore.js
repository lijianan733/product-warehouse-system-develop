/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.loadingloss.store.LoadingLossStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.loadingloss.model.LoadingLossModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/materialLoadingLossDescriptions',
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
