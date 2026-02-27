/**
 * Created by nan on 2020/9/10.
 * 最大最小值的范围值
 * 原本的最大最小值的值类型都是number，
 * 现在改为valueEx
 返回的是
 {
        clazz: "com.qpp.cgp.expression.RangeExpression",
        expression: "function expression(context) { return context.context.currentAttributeValue < context.inputs.max;}",
        expressionEngine: "JavaScript",
        inputs: [{name:'max',value:null},{name:'nin',value:null}],
        max: {clazz: "com.qpp.cgp.value.ConstantValue", constraints: Array(0), type: "Number", value: 12321321},
        min: null,
        promptTemplate: null,
        resultType: "String",
 }
 */
Ext.define('Ext.ux.form.field.RangeValueFieldV2', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.rangevaluefieldv2',
    defaults: {},
    layout: {
        type: 'hbox',
        align: 'middle'
    },
    isOnlyUseConstantValue: false,
    isValid: function () {
        var me = this;
        me.Errors = {};
        var valid = true;
        if (me.disabled == true) {
            return true;
        }
        if (me.allowBlank == true) {
            return true;
        }
        var simpleInput = me.getComponent('simpleInput');
        var complexInput = me.getComponent('complexInput');
        var operator = me.getComponent('operator');
        if (operator.isValid() == false) {
            valid = false;
            me.Errors = complexInput.getErrors();
        }
        if (complexInput.disabled == false) {
            if (complexInput.isValid()) {
            } else {
                valid = false;
                me.Errors = '该输入项为必输项';
            }
        } else {
            if (simpleInput.isValid()) {
            } else {
                valid = false;
                me.Errors = simpleInput.getErrors();
            }
        }
        return valid;
    },
    diyGetValue: function () {
        var me = this;
        var simpleInput = me.getComponent('simpleInput');
        var complexInput = me.getComponent('complexInput');
        var operator = me.getComponent('operator').getValue();
        var result = {
            minValue: null,
            maxValue: null,
            isEqualToMin: null,
            isEqualToMax: null
        };
        if (operator == '[min,max]' || operator == '[min,max)' || operator == '>=') {
            result.isEqualToMin = true;
        }
        if (operator == '(min,max]' || operator == '(min,max)' || operator == '>') {
            result.isEqualToMin = false;
        }
        if (operator == '[min,max]' || operator == '(min,max]' || operator == '<=') {
            result.isEqualToMax = true;
        }
        if (operator == '[min,max)' || operator == '(min,max)' || operator == '<') {
            result.isEqualToMax = false;
        }

        if (operator == '<' || operator == '<=') {
            result.maxValue = simpleInput.getValue()
        } else if (operator == '>' || operator == '>=') {
            result.minValue = simpleInput.getValue();
        } else if (operator == '[min,max]' || operator == '(min,max]' || operator == '(min,max)' || operator == '[min,max)') {
            result.maxValue = complexInput.getComponent('maxValue').getValue();
            result.minValue = complexInput.getComponent('minValue').getValue();
        }

        var expression = 'function expression(context) { return ';
        var conditions = [];
        if (!Ext.isEmpty(result.minValue)) {
            var str = 'context.context.currentAttributeValue ' + (result.isEqualToMin ? '>=' : '>') + ' context.inputs.min';
            conditions.push(str);
        }
        if (!Ext.isEmpty(result.maxValue)) {
            var str = 'context.context.currentAttributeValue ' + (result.isEqualToMax ? '<=' : '<') + ' context.inputs.max';
            conditions.push(str);
        }
        expression += conditions.join(' && ');
        expression += ';}';
        var inputs = [];
        if (result.minValue) {
            inputs.push({
                clazz: 'com.qpp.cgp.expression.ExpressionInput',
                name: 'min',
                value: result.minValue
            });
        }
        if (result.maxValue) {
            inputs.push({
                clazz: 'com.qpp.cgp.expression.ExpressionInput',
                name: 'max',
                value: result.maxValue
            });
        }
        var tranlateResult = {
            clazz: 'com.qpp.cgp.expression.RangeExpression',
            promptTemplate: null,
            inputs: inputs,
            expressionEngine: 'JavaScript',
            resultType: 'String',
            expression: expression,
            min: result.minValue,
            max: result.maxValue
        }
        return tranlateResult;
    },
    /**
     * 把RangeExpression转换成可用的格式
     * @param data
     */
    diySetValue: function (rawData) {
        var me = this;
        var data = {
            minValue: null,
            maxValue: null,
            isEqualToMin: null,
            isEqualToMax: null
        };
        console.log(rawData);
        if (rawData) {
            if (rawData.max) {
                data.maxValue = rawData.max;
            }
            if (rawData.min) {
                data.minValue = rawData.min;
            }
            var expression = rawData.expression;
            if (expression.indexOf('<=') != -1) {
                data.isEqualToMax = true;
            }
            if (expression.indexOf('<') != -1) {
                data.isEqualToMax = false;
            }
            if (expression.indexOf('>=') != -1) {
                data.isEqualToMin = true;
            }
            if (expression.indexOf('>') != -1) {
                data.isEqualToMin = false;
            }
        }
        var simpleInput = me.getComponent('simpleInput');
        var complexInput = me.getComponent('complexInput');
        var operator = me.getComponent('operator');
        var operation = '';
        if (Ext.isEmpty(data)) {

        } else {
            if (!Ext.isEmpty(data.minValue) && !Ext.isEmpty(data.maxValue)) {//最大最小都有
                complexInput.getComponent('minValue').setValue(data.minValue);
                complexInput.getComponent('maxValue').setValue(data.maxValue);
                if (data.isEqualToMin == true && data.isEqualToMax == true) {
                    operation = '[min,max]';
                } else if (data.isEqualToMin == false && data.isEqualToMax == true) {
                    operation = '(min,max]';
                } else if (data.isEqualToMin == false && data.isEqualToMax == false) {
                    operation = '(min,max)';
                } else if (data.isEqualToMin == true && data.isEqualToMax == false) {
                    operation = '[min,max)';
                }
            } else {
                simpleInput.setValue(Ext.isEmpty(data.minValue) ? data.maxValue : data.minValue);
                if (!Ext.isEmpty(data.minValue) && data.isEqualToMin == true) {
                    operation = '>=';
                } else if (!Ext.isEmpty(data.minValue) && data.isEqualToMin == false) {
                    operation = '>';
                } else if (!Ext.isEmpty(data.maxValue) && data.isEqualToMax == true) {
                    operation = '<=';
                } else if (!Ext.isEmpty(data.maxValue) && data.isEqualToMax == false) {
                    operation = '<';
                }
            }
            operator.setValue(operation);
        }
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'combo',
                displayField: 'display',
                valueField: 'value',
                editable: false,
                name: 'operator',
                itemId: 'operator',
                matchFieldWidth: false,
                value: '<',
                width: 100,
                allowBlank: false,
                labelWidth: 100,
                margin: '0 10 0 0',
                listConfig: {
                    itemTpl: Ext.create('Ext.XTemplate',
                        '<div title="{title}" ext:qtitle="title" ext:qtip="{display} : {display} tip" >{display}</div>'),
                },
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'display',
                        'value',
                        'title'
                    ],
                    data: [
                        {
                            display: '<',
                            value: '<'
                        },
                        {
                            display: '>',
                            value: '>'
                        },
                        {
                            display: '<=',
                            value: '<='
                        },
                        {
                            display: '>=',
                            value: '>='
                        },
                        /*   {
                               display: '!=',
                               value: '!='
                           },*/
                        {
                            display: '[min,max]',
                            value: '[min,max]',
                            title: 'min<=属性值<=max'
                        },
                        {
                            display: '[min,max)',
                            value: '[min,max)',
                            title: 'min<=属性值<max'
                        },
                        {
                            display: '(min,max)',
                            value: '(min,max)',
                            title: 'min<属性值<max'
                        },
                        {
                            display: '(min,max]',
                            value: '(min,max]',
                            title: 'min<属性值<=max'
                        }
                    ]
                }),
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var simpleInput = field.ownerCt.getComponent('simpleInput');
                        var complexInput = field.ownerCt.getComponent('complexInput');
                        var minValue = complexInput.getComponent('minValue');
                        var maxValue = complexInput.getComponent('maxValue');

                        if (Ext.Array.contains(['[min,max]', '[min,max)', '(min,max)', '(min,max]'], newValue)) {
                            simpleInput.hide();
                            simpleInput.setDisabled(true);
                            complexInput.show();
                            complexInput.setDisabled(false);
                            minValue.setDisabled(false);
                            maxValue.setDisabled(false);
                        } else {
                            complexInput.hide();
                            complexInput.setDisabled(true);
                            simpleInput.show();
                            simpleInput.setDisabled(false);
                            minValue.setDisabled(true);
                            maxValue.setDisabled(true);
                        }
                    }
                }
            },
            {
                xtype: 'valueexfield',
                itemId: 'simpleInput',
                allowBlank: false,
                flex: 1,
                name: 'minValue',
                isOnlyUseConstantValue: me.isOnlyUseConstantValue,
                commonPartFieldConfig: {
                    uxTextareaContextData: true,
                    defaultValueConfig: {
                        type: 'Number',
                        typeSetReadOnly: true,
                        clazz: 'com.qpp.cgp.value.ConstantValue',
                        clazzSetReadOnly: false
                    }
                }
            },
            {
                xtype: 'uxfieldcontainer',
                hidden: true,
                disabled: true,
                flex: 1,
                allowBlank: false,
                itemId: 'complexInput',
                layout: 'vbox',
                defaults: {
                    labelWidth: 45,
                    allowBlank: false,
                    disabled: true,
                    flex: 1,
                    labelAlign: 'right',
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'Number',
                            typeSetReadOnly: true,
                            clazz: 'com.qpp.cgp.value.ConstantValue',
                            clazzSetReadOnly: false
                        }
                    }
                },
                items: [
                    {
                        xtype: 'valueexfield',
                        name: 'minValue',
                        itemId: 'minValue',
                        width: '100%',
                        msgTarget: 'none',
                        isOnlyUseConstantValue: me.isOnlyUseConstantValue,
                        fieldLabel: i18n.getKey('min'),
                    },
                    {
                        xtype: 'valueexfield',
                        name: 'maxValue',
                        width: '100%',
                        msgTarget: 'none',
                        isOnlyUseConstantValue: me.isOnlyUseConstantValue,
                        itemId: 'maxValue',
                        fieldLabel: i18n.getKey('max'),
                    }
                ]
            }
        ];
        me.callParent(arguments);
    },
})
