/**
 * @Description:
 * @author nan
 * @date 2024/1/25
 */
Ext.Loader.syncRequire([
    'CGP.dyparams.controller.Controller',
    'CGP.common.condition.store.ContentAttributeStore'
])
Ext.define('CGP.dyparams.view.SetArgumentBtn', {
    extend: 'Ext.menu.Item',
    alias: 'widget.set_argument_btn',
    text: '动态参数赋值',
    sourceConfig: {
        /**
         * _id,
         * clazz
         */
    },
    contextStore: null,
    productId: null,
    /**
     * 获取动态参数列表获取到配置到source上的Id对应的配置
     * @param mvt
     */
    winCfg: {},
    handler: function (btn) {
        var controller = Ext.create('CGP.dyparams.controller.Controller', {
            clazz: btn.sourceConfig.clazz
        });
        controller.showDynamicParameterConfig(btn.sourceConfig._id, btn.sourceConfig.clazz, btn.contextStore, btn.winCfg);
    },
    initComponent: function () {
        var me = this;
        me.contextStore = me.contextStore || (function () {
            var contextData = [];
            contextData = JSBuildProductContentData(me.productId);
            var store = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                data: contextData
            });
            return store;
        })();
        me.callParent();
    }
})