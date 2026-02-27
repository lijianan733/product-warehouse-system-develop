/**
 * @Description:
 * @author nan
 * @date 2023/4/18
 */
Ext.define('CGP.mmaterialprocess.character.processcharacter.store.ProcessCharacterStore', {
    extend: 'Ext.data.Store',
    fields: [
        '_id', 'description', 'clazz'
    ],
    autoLoad: true,
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/processInfoDescription',
        reader: {
            type: 'json',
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
