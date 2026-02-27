/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.character.mrpprocessrelationship.store.MrpProcessRelationshipStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.character.mrpprocessrelationship.model.MrpProcessRelationshipModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/mrpProcessRelationships',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    sorters : [{
        property : 'modifiedDate',
        direction : 'DESC'
    }],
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
