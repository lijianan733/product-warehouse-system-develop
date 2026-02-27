/**
 * Created by nan on 2018/3/19.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.CommonPartField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    defaultValueConfig: {},//配置commonPartFieid中个组件的默认值
    defaults: {
        padding: '10 10 0 10',
        msgTarget: 'side'
    },
    isCanUseTemplate: false,//在配置表达式时是否可以使用便捷模板
    constructor: function (config) {
        var me = this;
        if (config && config.defaultValueConfig) {
            config.defaultValueConfig = Ext.Object.merge(me.defaultValueConfig, config.defaultValueConfig);
        }
        me.callParent([config]);
    },
    initComponent: function () {
        var me = this;
        Ext.apply(Ext.form.VTypes, {
            valid2: function (v) {
                /*  var isNumber = /^(\-|\+)?\d+(\.\d+)?$/;
                 return isNumber.test(v);*/
                return true
            },
            valid2Text: ''
        });
        var expressionStore = Ext.create('Ext.data.Store', {
            autoSync: true,
            id: JSGetUUID(),//唯一标识
            fields: [
                {name: 'clazz', type: 'string'},
                {name: 'expression', type: 'string'},
                {name: 'expressionEngine', type: 'string', defaultValue: 'JavaScript'},
                {name: 'inputs', type: 'array'},
                {name: 'resultType', type: 'string'},
                {name: 'promptTemplate', type: 'string'},
                {name: 'min', type: 'object', defaultValue: undefined},
                {name: 'max', type: 'object', defaultValue: undefined},
                {name: 'regexTemplate', type: 'object', defaultValue: undefined}
            ],
            data: []
        });
        me.items = [
            {
                xtype: 'combo',
                editable: false,
                name: 'clazz',
                itemId: 'clazz',
                fieldLabel: i18n.getKey('type'),
                value: 'com.qpp.cgp.value.ConstantValue',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        {name: 'clazz', type: 'string'},
                        {name: 'value', type: 'string'}
                    ],
                    data: [
                        {clazz: 'ConstantValue', value: 'com.qpp.cgp.value.ConstantValue'},
                        /*
                         {clazz: 'ProductAttrValueEx', value: 'com.qpp.cgp.domain.product.value.ProductAttributeValueEx'},

                         {clazz: 'UserAssignValue', value: 'com.qpp.cgp.value.UserAssignValue'},
                         */

                        {clazz: 'JsonPathValue', value: 'com.qpp.cgp.value.JsonPathValue'},
                        {clazz: 'ExpressionValueEx', value: 'com.qpp.cgp.value.ExpressionValueEx'}
                    ]
                }),
                displayField: 'clazz',
                valueField: 'value',
                listeners: {
                    'afterrender': function (view) {
                        if (me.defaultValueConfig.clazz) {
                            view.setValue(me.defaultValueConfig.clazz);
                        }
                    },
                    'change': function (view, newValue, oldValue) {
                        var container = view.ownerCt.items.items;
                        for (var i = 0; i < container.length; i++) {
                            if (Ext.Array.contains(['clazz', 'otherOperation', 'type'], container[i].getName())) {
                                continue;
                            }
                            container[i].setDisabled(true);
                            container[i].hide();
                        }
                        switch (newValue) {
                            case 'com.qpp.cgp.value.ConstantValue': {
                                var value = view.up().getComponent('value');
                                value.show();
                                value.setDisabled(false)
                                break;
                            }
                            case 'com.qpp.cgp.domain.product.value.ProductAttributeValueEx': {
                                var attributeID = view.up().getComponent('attributeID');
                                attributeID.show();
                                attributeID.setDisabled(false)
                                break;
                            }
                            case 'ClassSelector': {
                                break;
                            }
                            case 'com.qpp.cgp.value.UserAssignValue': {
                                break;
                            }
                            case 'com.qpp.cgp.value.JsonPathValue': {
                                var path = view.up().getComponent('path');
                                path.show();
                                path.setDisabled(false)
                                break;
                            }
                            case 'com.qpp.cgp.value.ExpressionValueEx': {
                                var expression = view.up().getComponent('expression');
                                expression.show();
                                expression.setDisabled(false)
                                break;
                            }
                        }
                    }
                }
            },
            {
                xtype: 'combo',
                editable: false,
                name: 'type',
                itemId: 'type',
                value: 'String',
                allowBlank: false,
                fieldLabel: i18n.getKey('valueType'),
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        {name: 'type', type: 'string'}
                    ],
                    data: [
                        {type: 'Boolean'},
                        {type: 'String'},
                        {type: 'Array'},
                        {type: 'Date'},
                        {type: 'Number'},
                        {type: 'Map'}
                    ]
                }),
                displayField: 'type',
                valueField: 'type',
                listeners: {
                    'afterrender': function (view) {
                        if (me.defaultValueConfig.type) {
                            view.setValue(me.defaultValueConfig.type);
                            var valueField = view.up().getComponent('value');
                            valueField.clearInvalid();
                        }
                    },
                    'change': function (view, newValue, oldValue) {
                        var value = view.up().getComponent('value');
                        var clazz = view.up().getComponent('clazz').getValue();
                        if (clazz == 'com.qpp.cgp.value.ConstantValue') {
                            switch (newValue) {
                                case 'Number' : {
                                    Ext.apply(Ext.form.VTypes, {
                                        valid2: function (v) {
                                            var isNumber = /^(\-|\+)?\d+(\.\d+)?$/;
                                            return isNumber.test(v);
                                        },
                                        valid2Text: '输入值必须为数值！'
                                    });
                                    break;
                                }
                                case 'Boolean' : {
                                    Ext.apply(Ext.form.VTypes, {
                                        valid2: function (v) {
                                            return v == 'true' || v == 'false'
                                        },
                                        valid2Text: '输入值必须为true或false'
                                    });
                                    break;
                                }
                                default : {
                                    Ext.apply(Ext.form.VTypes, {
                                        valid2: function (v) {
                                            return !Ext.isEmpty(v);
                                        },
                                        valid2Text: '该输入项不予许为空'
                                    });
                                    break;
                                }
                            }
                        }
                        value.validate();
                    }
                }
            },
            {
                xtype: 'textfield',
                name: 'value',
                itemId: 'value',
                vtype: 'valid2',
                allowBlank: false,
                fieldLabel: i18n.getKey('value')
            },
            {
                xtype: 'textfield',
                name: 'path',
                itemId: 'path',
                hidden: true,
                disabled: true,
                allowBlank: false,
                fieldLabel: i18n.getKey('path')
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'expression',
                itemId: 'expression',
                allowBlank: false,
                fieldLabel: i18n.getKey('expression'),
                hidden: true,
                disabled: true,
                layout: {xtype: 'hbox'},
                labelAlign: 'left',
                defaults: {
                    //去除原有的样式
                },
                items: [
                    {
                        xtype: 'button',
                        text: '编辑',
                        name: 'expression',
                        allowBlank: false,
                        expressionStore: expressionStore,
                        getFieldLabel: function () {
                            var me = this;
                            return me.ownerCt.getFieldLabel();
                        },
                        getErrors: function () {
                            return '不允许为空'
                        },
                        getValue: function () {
                            if (Ext.isEmpty(this.expressionStore.getAt(0))) {
                                return null;

                            } else {
                                var result = this.expressionStore.getAt(0).getData();//去除多余数据
                                for (var i in result) {
                                    if (Ext.isEmpty(result[i])) {
                                        delete result[i];
                                    }
                                }
                                return result;
                            }
                        },
                        isValid: function () {
                            var me = this;
                            if (me.disabled) {//禁用时不校验
                                return true;
                            } else {
                                return me.getValue() ? true : false;

                            }
                        },
                        getName: function () {
                            return this.name;
                        },
                        setValue: function (value) {
                            this.expressionStore.removeAll();
                            if (Ext.isEmpty(value)) {
                            } else {
                                var record = new this.expressionStore.model(value);
                                this.expressionStore.add(record);
                            }
                        },
                        handler: function (btn) {
                            var win = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.SetExpressionValueWindow', {
                                expressionValueStore: btn.expressionStore,//记录expressionValue的store
                                configurableId: null,//旧的配置现在暂时没用到,
                                isCanUseTemplate: me.isCanUseTemplate,//是否可以使用快捷的模板来创建function表达式，
                                uxTextareaContextData: me.uxTextareaContextData//表达式中使用的上下文
                            });
                            win.show();
                        }
                    }
                ],
                getValue: function () {
                    return this.items.items[0].getValue();
                },
                setValue: function (value) {
                    this.items.items[0].setValue(value);
                }
            }
        ];
        me.callParent(arguments);
    }
})
