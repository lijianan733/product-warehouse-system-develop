/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.character.techcharacter.store.CharacterFeatureStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.character.techcharacter.model.CharacterFeatureModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/techCharacterV2',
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
