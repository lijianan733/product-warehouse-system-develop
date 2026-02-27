Ext.define('Ext.ux.ui.Page', {
    extend: 'Ext.Viewport'
    , alias: 'widget.uxpage'
    , config: {
        block: ''
        , editSuffix: '_edit'
        , viewUrl: 'rest/BlockConfig/GetBlockConfig/'
        , autoLoadBlockCfg: true
    }
    , constructor: function (config) {
        var me = this;
        me.initConfig(config);
        config = Ext.merge({ layout: 'border' }, config);
        me.addEvents(
            'afterload'
        );
        me.callParent([config]);
    }
    , initComponent: function () {
        var me = this;
        me.callParent();
        if (me.autoLoadBlockCfg === true)
            me.loadBlockCfg();
    }
    , loadBlockCfg: function () {
        var me = this;
        var model = Ext.define('Page.ViewInfoModel', {
            extend: 'Ext.data.Model'
            , fields: [
                { name: 'Title', type: 'string' }
                , { name: 'Permission', type: 'string'}]
            , proxy: {
                type: 'uxrest'
                , api: {
                    read: path + me.viewUrl + me.block
                }
                , autoShowError: true
            }
        });
        model.load(0, {
            callback: function (m, o, s) {
                if (s) {
                    me.fireEvent('afterload', me, m);
                }
            }
        });
    }
});