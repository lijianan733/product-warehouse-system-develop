/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.define('CGP.mmaterialprocess.character.processcharacter.store.MMUInputCharacterStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.character.processcharacter.model.ProcessCharacterModel',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/processInfoDescription',
        reader: {
            type: 'json',
            ipProperty: '_id',
            root: 'data.content'
        }
    },
    sorters : [{
        property : 'modifiedDate',
        direction : 'DESC'
    }],
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})
