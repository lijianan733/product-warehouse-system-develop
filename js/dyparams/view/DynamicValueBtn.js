/**
 * @Description:
 * 全局参数
 * enablePCSElementsDynamic
 * dynamicValueConfig
 * targetClazz
 * @author nan
 * @date 2024/1/18
 */
Ext.Loader.syncRequire([
    'CGP.dyparams.view.ContextManageWin'
])
Ext.define("CGP.dyparams.view.DynamicValueBtn", {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.dynamic_value_btn',
    layout: {
        type: 'hbox',
        align: 'middle',
        pacK: 'middle'
    },
    contextStore: null,
    targetConfig: {
        /* _id: '59146164',
         clazz: 'xxxxx'*/
    },
    initComponent: function () {
        var me = this;
        window.targetClazz = me.targetConfig.clazz;
        me.items = [
            {
                xtype: 'displayfield',
                value: '动态变量配置',
            },
            {
                xtype: 'togglebutton',
                itemId: 'togglebutton',
                handler: function (btn) {
                    var value = btn.value;
                    window.enablePCSElementsDynamic = value;
                    window.dynamicValueConfig = window.dynamicValueConfig || CGP.dyparams.mixins.ExtraComponent.getDynamicValueConfig(me.targetConfig?._id);//动态值配置;
                    me.contextStore = Ext.data.StoreManager.get('pcsContextStore') || (function () {
                        var PCSContentData = CGP.dyparams.mixins.ExtraComponent.buildPCSContextData(window.dynamicValueConfig?.parameters);
                        Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                            storeId: 'pcsContextStore',
                            data: PCSContentData
                        });
                    })();
                    JSSetLoading(true);
                    setTimeout(function () {
                        Ext.ComponentQuery.query('*').map(function (item) {
                            var plugin = item.findPlugin('extra_component')
                            if (plugin?.showExtraComponent) {
                                if (value) {
                                    plugin.showExtraComponent();
                                } else {
                                    plugin.hideExtraComponent();
                                }
                            }
                            if (item.itemId == 'dyAttributeGroup') {
                                //整条工具栏显示隐藏
                                item.ownerCt.setVisible(value);
                            }
                        });
                        for (var i = 0; i < window.frames.length; i++) {
                            if (window.frames[i].receiveDynamicValueConfigStatue) {
                                window.frames[i].receiveDynamicValueConfigStatue(window.dynamicValueConfig, value, window.targetClazz);
                            }
                        }
                        JSSetLoading(false);
                    }, 100);
                    btn.ownerCt.getComponent('contextManage').setVisible(value);
                },
            },
            {
                xtype: 'button',
                text: '动态赋值参数管理',
                iconCls: 'icon_config',
                width: 130,
                itemId: 'contextManage',
                hidden: true,
                handler: function (btn) {
                    var win = Ext.create('CGP.dyparams.view.ContextManageWin', {
                        contextStore: Ext.data.StoreManager.get('pcsContextStore'),
                    });
                    win.show();
                }
            },
        ];
        me.callParent();
        me.on('afterrender', function () {
            if (me.targetConfig._id) {
                var dynamicValueConfig = CGP.dyparams.mixins.ExtraComponent.getDynamicValueConfig(me.targetConfig._id);//动态值配置
                var PCSContentData = CGP.dyparams.mixins.ExtraComponent.buildPCSContextData(dynamicValueConfig?.parameters);
                Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                    storeId: 'pcsContextStore',
                    data: PCSContentData
                });
                if (dynamicValueConfig?._id) {
                    setTimeout(function () {
                        var toggleButton = me.getComponent('togglebutton');
                        toggleButton.setToggleValue();
                        toggleButton.toggleBGImage();
                        toggleButton.handler(toggleButton);
                    }, 1000);
                }
            }
        });
    }
})