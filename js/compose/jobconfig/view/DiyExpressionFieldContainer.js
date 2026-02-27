/**
 * Created by nan on 2020/6/29.
 */
Ext.define("CGP.compose.jobconfig.view.DiyExpressionFieldContainer", {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    layout: {
        type: 'hbox'
    },
    defaults: {},
    labelAlign: 'left',
    alias: 'widget.diyexpressionfieldcontainer',
    comboStore: null,
    comboErrorTitle: null,
    allowBlank: true,
    comboChangeHandler: null,
    expressionFieldName: null,
    uxTextareaContextData: null,
    isValid: function () {
        var me = this;
        me.Errors = {};
        var valid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.disabled) {
            } else {
                if (item.isValid()) {
                } else {
                    valid = false;
                    me.Errors[item.errorTitle] = item.getErrors();
                }
            }
        }
        return valid;
    },
    diyGetValue: function () {
        var me = this;
        var result = me.getValue();
        if (Ext.isEmpty(result.clazz)) {
            return null;
        } else {
            return result;
        }

    },
    initComponent: function () {
        var me = this;
        var store = me.comboStore;
        me.items = [
            {
                name: 'clazz',
                xtype: 'combo',
                itemId: 'clazz',
                multiSelect: false,
                displayField: 'display',
                valueField: 'clazz',
                store: store,
                errorTitle: me.comboErrorTitle,
                editable: false,
                allowBlank: true,
                haveReset:true,
                flex: 1,
                matchFieldWidth: true,
                listeners: {
                    change: me.comboChangeHandler || function (combo, newValue, oldValue) {

                    }
                }
            },
            {
                xtype: 'expressionfield',
                name: me.expressionFieldName,
                margin: '0 0 0 5',
                hidden: true,
                errorTitle: '自定义表达式',
                allowBlank: true,
                width: 100,
                disabled: true,
                uxTextareaContextData: me.uxTextareaContextData,
                itemId: me.expressionFieldName,
/*
                defaultResultType: 'String',
*/
                defaultClazz: 'com.qpp.cgp.expression.Expression',
                expressionConfig: {
                    emptyText: '例如：function expression(args) { return args.context.batchId == 1 }'
                }
            }
        ];
        me.callParent();
    }
})
