Ext.syncRequire(['CGP.mmaterialprocess.mbom.view.information.views.UxFieldContainer']);
Ext.define('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
    extend: 'CGP.mmaterialprocess.mbom.view.information.views.UxFieldContainer',
    layout: 'hbox',
    value: null,
    isValid: function () {
        var me = this;
        if (me.allowBlank) {
            return true;
        } else {
            if (Ext.isEmpty(me.getValue())) {
                return false;
            } else {
                return true;
            }
        }
    },
    getErrors: function () {
        //暂时直接返回该字段
        return '不允许为空';
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'button',
                text: i18n.getKey('compile'),
                itemId: 'quantityDesc',
                name: 'editBtn',
                handler: function () {
                    Ext.create('Ext.window.Window', {
                        modal: true,
                        layout: 'fit',
                        maximizable: true,
                        //maximized: true,
                        width: 750,
                        height: 500,
                        title: i18n.getKey('choice') + i18n.getKey('type'),
                        items: [Ext.create('CGP.common.valueExV3.GroupGridTab', {
                            itemId: 'valueEx'
                        })],
                        listeners: {
                            afterrender: function (comp) {
                                var valueEx = comp.getComponent('valueEx');
                                valueEx.setValue(me.value);

                            }
                        },
                        bbar: ['->', {
                            xtype: 'button',
                            text: i18n.getKey('confirm'),
                            iconCls: 'icon_save',
                            handler: function () {
                                var win = this.ownerCt.ownerCt;
                                var valueEx = win.getComponent('valueEx');
                                me.value = valueEx.getValue();
                                win.close();
                            }
                        }, {
                            xtype: 'button',
                            text: i18n.getKey('cancel'),
                            iconCls: 'icon_cancel',
                            handler: function () {
                                var win = this.ownerCt.ownerCt;
                                win.close();
                            }
                        }]
                    }).show();
                }
            }
        ];
        me.callParent(arguments);
    },
    getValue: function () {
        var me = this;
        return me.value;
    },
    setValue: function (data) {
        var me = this;
        me.value = data;
    }
});
