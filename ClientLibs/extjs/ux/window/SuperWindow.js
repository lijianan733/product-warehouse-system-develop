/**
 * commwindow
 * @Author: miao
 * @Date: 2021/11/3
 */
Ext.define("Ext.ux.window.SuperWindow", {
    extend: "Ext.window.Window",
    alias: 'widget.superwindow',
    title: null,
    modal: true,
    bodyPadding: 10,
    layout: 'fit',
    width: 500,
    height: 300,
    isView: false,//true显示确认按钮
    data: null,//要初始化的表单数据
    receiver: null,
    confirmHandler: null,//确认按钮事件
    initComponent: function () {
        var me = this;

        me.items = me.items || [
            {
                xtype: 'form',
                itemId: 'wform',
                border: 0,
                items: [],
                listeners: {
                    afterrender: {
                        fn: function (comp) {
                            var wind = comp.ownerCt;
                            if (wind.data) {
                                comp.setValue(wind.data);
                            }
                        }, single: true
                    }
                },
                setValue: function (data) {

                },
                getValue: function () {

                }
            }
        ];
        me.dockedItems = [{
            xtype: 'toolbar',
            dock: 'bottom',
            hidden: me.isView,
            items: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: me.confirmHandler || function (btn) {
                        var window = btn.ownerCt.ownerCt;
                        var formComp = window.getComponent('wform');
                        if (!formComp.isValid()) {
                            return false;
                        }
                        ///todo: get wform data
                        window.close();
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }
            ]
        }];
        me.callParent(arguments);
    },

});