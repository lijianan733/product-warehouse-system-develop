/**
 * Created by nan on 2020/9/10.
 * 最大最小值的范围值
 */
Ext.define('Ext.ux.form.field.RangeValueField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.rangevaluefield',
    defaults: {},
    layout: {
        type: 'hbox'
    },
    isValid: function () {
        var me = this;
        me.Errors = {};
        var valid = true;
        var simpleInput = me.getComponent('simpleInput');
        var complexInput = me.getComponent('complexInput');
        var operator = me.getComponent('operator');
        if (complexInput.disabled == false) {
            for (var i = 0; i < complexInput.items.length; i++) {
                var item = complexInput.items.items[i];
                if (item.disabled) {
                } else {
                    if (item.isValid()) {
                    } else {
                        valid = false;
                        me.Errors[item.getFieldLabel()] = item.getErrors();
                    }
                }
            }
        } else {
            if (simpleInput.isValid()) {
            } else {
                valid = false;
                me.Errors[simpleInput.getFieldLabel()] = simpleInput.getErrors();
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
            result.maxValue = simpleInput.getValue();
        } else if (operator == '>' || operator == '>=') {
            result.minValue = simpleInput.getValue();
        } else if (operator == '[min,max]' || operator == '(min,max]' || operator == '(min,max)' || operator == '[min,max)') {
            result.maxValue = complexInput.getComponent('maxValue').getValue();
            result.minValue = complexInput.getComponent('minValue').getValue();
        }
        return result;
    },
    diySetValue: function (data) {
        var me = this;
        var simpleInput = me.getComponent('simpleInput');
        var complexInput = me.getComponent('complexInput');
        var operator = me.getComponent('operator');
        var operation = '';
        if (data) {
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
        } else {
            operator.setValue('<');
            simpleInput.setValue(null);
        }

    },
    initComponent: function () {
        var me = this;
        Ext.apply(Ext.form.field.VTypes, {
            minAndMax: function (val, field) {
                var VTypes = this
                if (field.itemId == 'minValue') {
                    var max = field.ownerCt.getComponent('maxValue');
                    if (Ext.isEmpty(max.getValue())) {
                        return true;
                    }
                    if (val < max.getValue()) {
                        max.clearInvalid();
                        return true;
                    } else {
                        VTypes.minAndMaxText = '最小值必须小于最大值';
                        return false
                    }
                } else {
                    var min = field.ownerCt.getComponent('minValue');
                    if (Ext.isEmpty(min.getValue())) {
                        return true;
                    }
                    if (val > min.getValue()) {
                        min.clearInvalid();
                        return true;
                    } else {
                        VTypes.minAndMaxText = '最大值必须大于最小值';
                        return false
                    }
                }
            },
            minAndMaxText: '请输入正确数值'
        });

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
                        /*{
                            display: '==',
                            value: '=='
                        },*/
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
                xtype: 'numberfield',
                itemId: 'simpleInput',
                allowBlank: false,
                flex: 1,
                name: 'minValue'
            },
            {
                xtype: 'fieldcontainer',
                hidden: true,
                disabled: true,
                flex: 1,
                itemId: 'complexInput',
                layout: 'hbox',
                items: [
                    {
                        xtype: 'numberfield',
                        flex: 1,
                        labelWidth: 45,
                        margin: '0 5 0 0',
                        allowBlank: false,
                        disabled: true,
                        name: 'minValue',
                        vtype: 'minAndMax',
                        itemId: 'minValue',
                        fieldLabel: i18n.getKey('min')
                    },
                    {
                        xtype: 'numberfield',
                        flex: 1,
                        labelWidth: 45,
                        allowBlank: false,
                        disabled: true,
                        name: 'maxValue',
                        vtype: 'minAndMax',
                        itemId: 'maxValue',
                        fieldLabel: i18n.getKey('max')
                    }
                ]
            }
        ];
        me.callParent(arguments);
    },
})
