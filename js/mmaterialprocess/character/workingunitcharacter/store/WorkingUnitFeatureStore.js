/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.character.workingunitcharacter.store.WorkingUnitFeatureStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.character.workingunitcharacter.model.WorkingUnitFeatureModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/workingUnitCharacterV2',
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
