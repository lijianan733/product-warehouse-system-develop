Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PositionInitialize", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.positioninit',
    width: "100%",
    border: false,
    layout: {
        type: 'table',
        columns: 2
    },
    //bodyStyle:'overflow-x:visible;overflow-y:auto;',
    fieldDefaults: {
        labelAlign: 'right',
        width: 280,
        labelWidth: 120,
        msgTarget: 'side'
    },
    data: null,
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'numberfield',
                name: 'x',
                fieldLabel: i18n.getKey('x'),
                itemId: 'x',
                value: 0,
                allowBlank: false
            },
            {
                xtype: 'numberfield',
                name: 'y',
                fieldLabel: i18n.getKey('y'),
                itemId: 'y',
                value: 0,
                allowBlank: false
            },
            {
                xtype: 'numberfield',
                name: 'width',
                fieldLabel: i18n.getKey('width'),
                itemId: 'width',
                value: 0,
                allowBlank: false
            },
            {
                xtype: 'numberfield',
                name: 'height',
                fieldLabel: i18n.getKey('height'),
                itemId: 'height',
                value: 0,
                allowBlank: false
            },
            {
                xtype: 'numberfield',
                name: 'rotate',
                fieldLabel: i18n.getKey('rotate'),
                itemId: 'rotate',
                value: 0,
                allowBlank: false
            },
            {
                xtype: 'button',
                text: i18n.getKey('convert90'),
                itemId: 'convertCoordinates',
                iconCls: 'icon_calculator',
                margin: '-3 5 5 5',
                handler: function (btn) {
                    var btnParent = btn.ownerCt;
                    var x = btnParent.getComponent('x').getValue();
                    var y = btnParent.getComponent('y').getValue();
                    var width = btnParent.getComponent('width').getValue();
                    var height = btnParent.getComponent('height').getValue();
                    btnParent.getComponent('width').setValue(height);
                    btnParent.getComponent('height').setValue(width);
                    btnParent.getComponent('x').setValue(x + (width - height) / 2);
                    btnParent.getComponent('y').setValue(y - (width - height) / 2);
                }
            }
        ];
        me.callParent(arguments);
    },

    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.xtype != 'button') {
                item.setValue(data[item.name])
            }
        })
    },
    getValue: function () {
        var me = this, data = {};
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.xtype != 'button') {
                data[item.name] = item.getValue();
            }
        });
        return data;
    }
});
