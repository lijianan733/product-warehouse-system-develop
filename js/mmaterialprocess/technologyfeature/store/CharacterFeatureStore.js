/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.technologyfeature.store.CharacterFeatureStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.technologyfeature.model.CharacterFeatureModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/techCharacters',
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
