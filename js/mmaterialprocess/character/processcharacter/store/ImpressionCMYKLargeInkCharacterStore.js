/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.define('CGP.mmaterialprocess.character.processcharacter.store.ImpressionCMYKLargeInkCharacterStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.character.processcharacter.model.ImpressionCMYKLargeInkCharacterModel',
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
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})
