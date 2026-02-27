/**
 * Created by admin on 2020/7/13.
 * impressionTest
 * var cont={
   "context" : {
      "col" : 1,
      "row" : 1,
      "maxCol" : 10,
      "maxRow" : 10
   }
};
 expression(cont)
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.LayoutExpression", {
    extend: 'Ext.container.Container',
    alias: 'widget.expcombo',
    fieldLabel: '',
    name: '',
    layout: 'hbox',
    border: false,
    expressions: {
        LRTB: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return (row-1)*cols+col;}",
        RLTB: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return (row-1)*cols+cols-col+1;}",
        LRBT: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return (rows-row)*cols+col;}",
        RLBT: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return (rows-row)*cols+cols-col+1;}",
        TBLR: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return (col-1)*rows+row;}",
        TBRL: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return (cols-col)*rows+row;}",
        BTLR: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return (col-1)*rows+rows-row+1;}",
        BTRL: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return (cols-col)*rows+rows-row+1;}",
        custom: "function expression(context){var col=context.context.col;var row=context.context.row;var cols=context.context.maxCol;var rows=context.context.maxRow;return 1;}"
    },
    value: 'LRTB',
    allowBlank: true,
    haveReset: false,
    userExp: null,
    defaults: {},
    initComponent: function () {
        var me = this;
        var comboData = Ext.Array.map(Object.keys(me.expressions), function (item) {
            return {"value": item, "displayName": i18n.getKey(item)}
        })
        me.items = [
            {
                xtype: 'combo',
                itemId: 'comboExpression',
                fieldLabel: me.fieldLabel,
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: comboData
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: me.value,
                haveReset: me.haveReset,
                editable: false,
                allowBlank: me.allowBlank,
                labelAlign: 'right',
                flex: 1,
                listeners: {
                    collapse: function (comp) {
                        var newVal = comp.getValue();
                        if (newVal == 'custom')
                            me.expressionWind(newVal);
                    },
                    change: function (comp, newValue, oldValue) {
                        me.userExp = me.expressions[newValue];
                    }
                }
            },
            {
                xtype: 'button',
                margin: '0 5 0 5',
                text: i18n.getKey('expression') + i18n.getKey('check'),
                handler: function () {
                    me.expressionWind(me.getComponent('comboExpression').value);
                }
            },
            {
                xtype: 'hiddenfield',
                itemId: 'hidValue',
                name: me.name,
                value: ''
            }];
        me.callParent(arguments);
    },
    expressionWind: function (comboVal) {
        var me = this;
        var readOnly = (comboVal != 'custom');
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowexpression",
            title: i18n.getKey('expression'),
            modal: true,
            bodyPadding: 10,
            width: 500,
            height: 300,
            layout: 'fit',
            items: [
                {
                    xtype: 'textarea',
                    //fieldLabel: i18n.getKey('expression'),
                    itemId: 'txtExpression',
                    readOnly: readOnly,
                    value: me.customExp || me.expressions[comboVal],
                    allowBlank: false
                }
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    hidden: readOnly,
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt;
                        me.customExp = wind.getComponent('txtExpression').getValue();
                        wind.close();
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    hidden: readOnly,
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }]
        });
        win.show();
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        var expCombo = me.getComponent('comboExpression');
        if (!expCombo.allowBlank && !expCombo.isValid())
            isValid = false;
        return isValid;
    },
    getValue: function () {
        var me = this;
        var comboValue = me.getComponent('comboExpression').getValue();
        if (comboValue == 'custom') {
            return me.customExp;
        }
        return me.expressions[comboValue];
    },
    setValue: function (data) {
        var me = this;
        var comboValue = 'custom';
        for (var key in me.expressions) {
            if (me.expressions && me.expressions[key] == data) {
                comboValue = key;
            }
        }
        if (comboValue && comboValue == 'custom') {
            me.expressions['custom'] = data || me.customExp;
            me.customExp = me.expressions['custom'];
        }
        me.getComponent('comboExpression').setValue(comboValue);

    }
});
