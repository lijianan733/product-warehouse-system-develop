/**
 * @Description:
 * @author nan
 * @date 2024/10/23
 */
Ext.define('CGP.common.range.view.RangeValueFieldV3', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.rangevaluefieldv3',
    defaults: {},
    layout: {
        type: 'hbox',
        align: 'middle'
    },
    contentAttributeStore: null,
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

        return result;
    },
    /**
     * 把RangeExpression转换成可用的格式
     * @param data
     */
    diySetValue: function (data) {
        var me = this;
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
                store: {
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
                },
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
                xtype: 'expressionfieldv2',
                itemId: 'simpleInput',
                allowBlank: false,
                flex: 1,
                name: 'minValue',
                contentAttributeStore: me.contentAttributeStore,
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
                        xtype: 'expressionfieldv2',
                        name: 'minValue',
                        itemId: 'minValue',
                        width: '100%',
                        msgTarget: 'none',
                        fieldLabel: i18n.getKey('min'),
                        contentAttributeStore: me.contentAttributeStore,
                    },
                    {
                        xtype: 'expressionfieldv2',
                        name: 'maxValue',
                        width: '100%',
                        msgTarget: 'none',
                        contentAttributeStore: me.contentAttributeStore,
                        itemId: 'maxValue',
                        fieldLabel: i18n.getKey('max'),
                    }
                ]
            }
        ];
        me.callParent(arguments);
    },
})
