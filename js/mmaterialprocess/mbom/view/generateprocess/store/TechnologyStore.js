/**
 * Created by nan on 2019/5/17.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.store.TechnologyStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.generateprocess.model.TechnologyModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/technologies',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    params: null,
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});
