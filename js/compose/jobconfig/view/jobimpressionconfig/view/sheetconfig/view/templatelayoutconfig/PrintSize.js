/**
 * PrintSize
 * @Author: miao
 * @Date: 2022/1/11
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PrintSize", {
    extend: "Ext.form.Panel",
    alias: 'widget.printsize',
    layout: {
        type: 'hbox',
    },
    margin: '0 0 10 0',
    fieldDefaults: {
        labelAlign: 'right',
        width: 360,
        labelWidth: 120,
        msgTarget: 'side'
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'checkbox',
                itemId: 'printSize',
                fieldLabel: i18n.getKey('指定纸张大小'),
                name: 'isSpecifyPrintSize',
                width: 380,
                listeners: {
                    change: function (comp, newValue, oldValue) {
                        var printWidth = comp.ownerCt.getComponent('printWidth');
                        var printHeight = comp.ownerCt.getComponent('printHeight');
                        if (newValue) {
                            printWidth.enable();
                            printHeight.enable();
                        } else {
                            printWidth.disable();
                            printHeight.disable();
                        }
                    }
                }
            },
            {
                xtype: 'numberfield',
                name: 'printWidth',
                fieldLabel: i18n.getKey('width'),
                itemId: 'printWidth',
                allowBlank: false,
                disabled: true,
                decimalPrecision: 4,
                regex: /^(?!0$).*/,
                regexText: '值不能为0',
                minValue: 0.0001
            },
            {
                xtype: 'displayfield',
                name: 'home_score',
                width: 20,
                value: '(pt)'
            },
            {
                xtype: 'numberfield',
                name: 'printHeight',
                fieldLabel: i18n.getKey('height'),
                itemId: 'printHeight',
                allowBlank: false,
                disabled: true,
                decimalPrecision: 4,
                regex: /^(?!0$).*/,
                regexText: '值不能为0',
                minValue: 0.0001
            },
            {
                xtype: 'displayfield',
                name: 'home_score',
                width: 20,
                value: '(pt)'
            }
        ];
        me.callParent(arguments);
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                if (!item.disabled && item.isValid() == false) {
                    isValid = false;
                }
            });
        }
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        if (data["isSpecifyPrintSize"]) {
            for (var item of items) {
                if (item.xtype == 'displayfield') {
                    continue;
                }
                item.setValue(data[item.name])
            }
        } else {
            items[0].setValue(data["isSpecifyPrintSize"])
        }
    },
    getValue: function () {
        var me = this, data = {};
        var items = me.items.items;
        if (items[0].getValue()) {
            for (var item of items) {
                if (item.xtype == 'displayfield') {
                    continue;
                }
                data[item.name] = item.getValue();
            }
        } else {
            data['isSpecifyPrintSize'] = items[0].getValue();
        }
        return data;
    }
})