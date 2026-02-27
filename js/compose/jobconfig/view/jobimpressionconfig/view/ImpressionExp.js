/**
 * ImpressionExp
 * @Author: miao
 * @Date: 2021/11/29
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionExp", {
    extend: 'Ext.panel.Panel',
    alias: 'widget.impressionexp',
    fieldLabel: '',
    name: '',
    layout: {
        type: 'hbox',
        align: 'stretch '
    },
    border: false,
    expressions: {
        minImpressionExp: {
            "clazz": "com.qpp.cgp.expression.Expression",
            "resultType": "String",
            "expressionEngine": "JavaScript",
            "inputs": [],
            "expression": "function expression() {\n    var impressionExp='minImpressionExp';var indicators = arguments[0].context.indicators;\n    var usedIndicator;\n\tvar options=['HP5500','HP10000','EPSON9908','EPSON7280'];\n    for (var i = 0; i < indicators.length; i++) {\n\t\tfor (var j = 0; j < options.length; i++) {{\n\t\t\tif (indicators[i].impressionName == options[j]&&indicators[i].isSupported) { \n\t\t\t\tusedIndicator = indicators[i] ;\n\t\t\t\tbreack;\n\t\t\t}\n\t\t});        \n    }\n    return usedIndicator?.impressionName;\n}",
            "multilingualKey": "com.qpp.cgp.expression.Expression"
        },
        lossAreaExp: {
            "clazz": "com.qpp.cgp.expression.Expression",
            "resultType": "String",
            "expressionEngine": "JavaScript",
            "inputs": [],
            "expression": "function expression() {\n    var impressionExp='lossAreaExp';var indicators = arguments[0].context.indicators;\n    var usedIndicator;\n    var result = \"\";\n    var indHP10000_2 = null, indHP10000_1 = null, indEPSON26_2 = null, indEPSON26_1 = null;\n    var indEPSON43_2 = null, indEPSON43_1 = null, indHP5500 = null;\n    for (var i = 0; i < indicators.length; i++) {\n        if (indicators[i].impressionName == \"EPSON9908_26_1\") {\n            indEPSON26_1 = indicators[i]\n        }\n        else if (indicators[i].impressionName == \"EPSON9908_43_1\") {\n            indEPSON43_1 = indicators[i]\n        }\n        else if (indicators[i].impressionName == \"HP10000_1\") {\n            indHP10000_1 = indicators[i]\n        }\n        else if (indicators[i].impressionName == \"EPSON9908_26_2\") {\n            indEPSON26_2 = indicators[i]\n        }\n        else if (indicators[i].impressionName == \"EPSON9908_43_2\") {\n            indEPSON43_2 = indicators[i]\n        }\n        else if (indicators[i].impressionName == \"HP10000_2\") {\n            indHP10000_2 = indicators[i]\n        }\n        else if (indicators[i].impressionName == \"HP5500\") {\n            indHP5500 = indicators[i]\n        }\n    }\n\n    var HP5500printQty = indHP5500.sheetTemplateNamesQty[\"面纸衬纸\"];\n    var HP10000_1printQty = indHP10000_1.sheetTemplateNamesQty[\"面纸衬纸\"];\n    var EPSON26_1printQty = indEPSON26_1.sheetTemplateNamesQty[\"面纸衬纸\"];\n    var EPSON26_2printQty = indEPSON26_2.sheetTemplateNamesQty[\"面纸\"] + indEPSON26_2.sheetTemplateNamesQty[\"衬纸正面\"]\n    var EPSON43_1printQty = indEPSON43_1.sheetTemplateNamesQty[\"面纸衬纸\"];\n\n    var selection = function (pIndicators, supEPSON26_2) {\n        var ePSON43_2 = null, ePSON26_2 = null;\n        for (var i = 0; i < pIndicators.length; i++) {\n            if (indicators[i].impressionName == \"EPSON9908_26_2\") {\n                ePSON26_2 = indicators[i]\n            }\n            else if (indicators[i].impressionName == \"EPSON9908_43_2\") {\n                ePSON43_2 = indicators[i]\n            }\n        }\n        if (supEPSON26_2) {\n            if (EPSON26_2printQty < 26) {\n                usedIndicator = ePSON26_2\n            }\n            else {\n                usedIndicator = ePSON43_2\n            }\n        }\n        else {\n            if (ePSON43_2.isSupported) {\n                usedIndicator = ePSON43_2\n            }\n            else { usedIndicator = ePSON43_2 }\n        }\n    };\n\n    if (indHP10000_1) {\n        if (indHP10000_1.isSupported) {\n            if (HP10000_1printQty < 2001) {\n                if (indHP5500 && indHP5500.isSupported) {\n                    if (HP5500printQty < 2001) {\n                        usedIndicator = indHP5500\n                    }\n                    else {\n                        usedIndicator = indHP10000_1\n                    }\n                }\n                else {\n                    usedIndicator = indHP10000_1\n                }\n            }\n            else {\n                usedIndicator = indHP10000_1\n            }\n        }\n        else {\n            if (indHP10000_2.isSupported) {\n                usedIndicator = indHP10000_2\n            }\n            else {\n                if (indEPSON26_1.isSupported) {\n                    if (EPSON26_1printQty < 26) {\n                        usedIndicator = indEPSON26_1\n                    }\n                    else {\n                        if (EPSON43_1printQty < 26) {\n                            usedIndicator = indEPSON43_1\n                        }\n                        else {\n                            selection(indicators, indEPSON26_2.isSupported)\n                        }\n                    }\n                }\n                else {\n                    if (indEPSON43_1.isSupported) {\n                        if (EPSON43_1printQty < 26) {\n                            usedIndicator = indEPSON43_1\n                        }\n                        else {\n                            selection(indicators, indEPSON26_2.isSupported)\n                        }\n                    }\n                    else {\n                        selection(indicators, indEPSON26_2.isSupported)\n                    }\n                }\n            }\n        }\n    }\n    else {\n        selection(indicators)\n    }\n\n    if (usedIndicator && usedIndicator.impressionName) {\n        result = usedIndicator.impressionName\n    }\n\n    return result\n}",
            "multilingualKey": "com.qpp.cgp.expression.Expression"
        },
        custom: {
            "clazz": "com.qpp.cgp.expression.Expression",
            "resultType": "String",
            "expressionEngine": "JavaScript",
            "inputs": [],
            "expression": "function expression() {var impressionExp='custom';}",
            "multilingualKey": "com.qpp.cgp.expression.Expression"
        }
    },
    value: 'LRTB',
    allowBlank: true,
    haveReset: false,
    userExp: null,
    data: null,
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
                haveReset: me.haveReset,
                editable: false,
                allowBlank: me.allowBlank,
                labelAlign: 'right',
                width: 300,
                margin: '0px 5px',
                listeners: {
                    collapse: function (comp) {
                        var newVal = comp.getValue();
                        if (newVal == 'custom')
                            me.expressionWind();
                    },
                    change: function (comp, newValue, oldValue) {
                        if (newValue != 'custom') {
                            me.expressionStore.removeAll();
                            me.expressionStore.add(me.expressions[newValue]);
                        } else {
                            me.expressionStore.removeAll();
                            var expValue = me.expressions[newValue];
                            if (me.data && !(me.data.expression.indexOf('minImpressionExp') > 0 || me.data.expression.indexOf('lossAreaExp') > 0)) {
                                expValue = me.data;
                            }
                            me.expressionStore.add(expValue);
                        }
                    }
                }
            },
            {
                xtype: 'button',
                iconCls: 'icon_check',
                text: i18n.getKey('expression') + i18n.getKey('check'),
                handler: function () {
                    me.expressionWind();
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
    expressionWind: function () {
        var me = this;
        var comboVal = me.getComponent('comboExpression').value
        var readOnly = (comboVal != 'custom');
        /*
         var win = Ext.create('CGP.common.valueExV3.view.SetExpressionValueWindow', {
                  readOnly: readOnly,
                  expressionValueStore: me.expressionStore,//记录expressionValue的store
                  uxTextareaContextData: me.uxTextareaContextData,//表达式中使用的上下文
              });
              win.show();
              */
        var controller = Ext.create('CGP.common.condition.controller.Controller');
        var str = me.expressionStore.getAt(0).getData().expression;
        str = controller.splitFunctionBody(str);
        var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
            initData: str,
            contextType: 'diyContext',
            contentAttributeStore: null,
            readOnly: readOnly,
            diyContextPanelCfg: {
                xtype: 'treepanel',
                title: 'MMVT上下文结构示例数据',
                header: false,
                border: false,
                rootVisible: false,
                store: {
                    xtype: "treestore",
                    fields: ['text', 'value'],
                    root: {
                        expanded: true,
                        children: (function () {
                            var form = me.ownerCt.ownerCt;
                            var data = form.getValue();
                            var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                            var context = controller.builderContext(data);
                            var treeData = JSJsonToTree(context);
                            return treeData;
                        })()
                    },
                },
                columns: [
                    {
                        xtype: 'actioncolumn',
                        width: 30,
                        items: [
                            {
                                iconCls: 'icon_ux_left',
                                tooltip: '插入到表达式',
                                isDisabled: function (view, rowIndex, colIndex, meta, record) {
                                    if (record.isLeaf() == true) {
                                        return false;
                                    } else {
                                        throw '故意'
                                    }
                                },
                                handler: function (view, rowIndex, colIndex, a, b, record) {
                                    var grid = view.ownerCt;
                                    var arr = [];
                                    record.bubble(function (node) {
                                        if (node.isLeaf()) {
                                            arr.push(`["${node.get('text')}"]`);
                                        } else if (node.isRoot()) {
                                            arr.push(`args`);
                                        } else if (node.get('text') == 'sheetTemplatesQty' ||
                                            node.get('text') == 'sheetTemplateNamesQty' ||
                                            node.get('text') == 'indicators' ||
                                            node.get('text') == 'context') {
                                            arr.push('.' + node.get('text'));
                                        } else {
                                            arr.push(`[${node.get('text')}]`);
                                        }
                                    });
                                    arr = arr.reverse();
                                    var attributePath = arr.join('');
                                    console.log(attributePath)
                                    var win = grid.up('[xtype=custom_condition_window]');
                                    win.insertAtCursor(attributePath);
                                    grid.getSelectionModel().select(record);
                                }
                            }]
                    },
                    {
                        text: 'key',
                        xtype: 'treecolumn',
                        dataIndex: 'text',
                        flex: 1,
                    },
                    {
                        text: 'value',
                        dataIndex: 'value',
                        flex: 1,
                    }
                ],
                listeners: {
                    afterrender: function () {
                        console.log(arguments);
                        this.ownerCt.ownerCt.getComponent('extraFeature').hide();
                        this.expandAll();
                    }
                }
            },
            saveHandler: function (str) {
                console.log(str);
                var record = null;
                me.expressionStore.removeAll();
                var controller = Ext.create('CGP.common.condition.controller.Controller');
                str = controller.buildCompleteFunction(str);
                me.expressionStore.add({
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": `${str}`,
                        "multilingualKey": "com.qpp.cgp.expression.Expression"
                    }
                );
                window.close();
            },
            isValid: function () {
                var me = this;
                return true;
            },
        });
        win.show()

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
        return me.expressionStore;
    },

    setValue: function (data) {
        var me = this;
        if (Ext.isEmpty(data) || Ext.isEmpty(data.expression)) {
            return false;
        }
        me.data = data;
        var comboValue = 'custom';
        if (data.expression.indexOf('minImpressionExp') >= 0) {
            comboValue = 'minImpressionExp';
        } else if (data.expression.indexOf('lossAreaExp') >= 0) {
            comboValue = 'lossAreaExp';
        }
        me.getComponent('comboExpression').setValue(comboValue);

    }
});
