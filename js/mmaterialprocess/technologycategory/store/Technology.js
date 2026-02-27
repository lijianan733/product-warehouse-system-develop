/**
 * 获取指定分类下的工艺
 */
Ext.define('CGP.mmaterialprocess.technologycategory.store.Technology', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.technologycategory.model.Technology',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/categories/{techCategory}/techs',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    params: null,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    },
    autoLoad: false
});
