/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.dmuandmmtrelationship.store.DMUAndMMTRelationshipModelStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.dmuandmmtrelationship.model.DMUAndMMTRelationshipModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/management/dmuandmmt',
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
