/**
 * @author xiu
 * @date 2024/12/19
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateValueExField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.create_valueexfield',
    width: 500,
    layout: 'hbox',
    isFixedValue: true,
    labelAlign: 'left',
    defaults: {
        margin: '5 10 10 10',
    },
    checkProperties: function (prop1, prop2, obj) {
        const hasProp1 = prop1 in obj; // 检查 prop1 是否在 obj 中
        const hasProp2 = prop2 in obj; // 检查 prop2 是否在 obj 中

        if (hasProp1 && hasProp2) {
            return 3; // 两者都存在，前者优先
        } else if (hasProp1) {
            return 1; // 仅 prop1 存在
        } else if (hasProp2) {
            return 2; // 仅 prop2 存在
        } else {
            return 4; // 两者都不存在
        }
    },
    diySetValue: function (data) {
        var me = this,
            {name} = me,
            numberfield = me.getComponent('numberfield'),
            valueexfield = me.getComponent('valueexfield'),
            changeField = me.getComponent('changeField'),
            valueStatus = me.checkProperties(name, name + 'Expression', data),
            statusGather = {
                1: true,
                2: false,
                3: true,
                4: true,
            },
            isFixedValue = statusGather[valueStatus],
            setName = isFixedValue ? name : name + 'Expression',
            visibleGather = {
                true: function () {
                    numberfield.setValue(data[setName]);
                },
                false: function () {
                    valueexfield.diySetValue(data[setName]);
                }
            };

        me.isFixedValue = !isFixedValue;
        changeField.handler(changeField);
        visibleGather[isFixedValue]();
    },
    diyGetValue: function () {
        var me = this,
            {isFixedValue, name} = me,
            numberfield = me.getComponent('numberfield'),
            valueexfield = me.getComponent('valueexfield'),
            statusGather = {
                true: function () {
                    return numberfield.getValue();
                },
                false: function () {
                    return valueexfield.diyGetValue();
                }
            };
        return {
            [name]: statusGather[isFixedValue]()
        }
    },
    initComponent: function () {
        var me = this,
            {name} = me,
            productId = JSGetQueryString('productId'),
            contextStore = me.contextStore;

        if (!contextStore) {
            var contextData = JSBuildProductContentData(productId, 'args.context');
            
            contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contextStore',
                data: contextData
            });
        }

        me.items = [
            {
                xtype: 'numberfield',
                name: 'numberfield',
                itemId: 'numberfield',
                width: 156,
                allowBlank: false,
                minValue: 0,
                labelWidth: 30,
            },
            {
                xtype: 'valueexfield',
                name: 'valueexfield',
                itemId: 'valueexfield',
                allowBlank: true,
                hidden: true,
                disabled: true,
                labelWidth: 30,
                width: 260,
                diySetValue: function (data) {
                    var me = this;
                    me.setValue({
                        "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                        "type": "Number",
                        "defaultValue": "",
                        "expression": data,
                        "constraints": []
                    });
                },
                diyGetValue: function () {
                    var me = this,
                        getValue = me.getValue();
                    return getValue['expression'];
                },
                commonPartFieldConfig: {
                    uxTextareaContextData: true,
                    defaultValueConfig: {
                        type: 'Number',
                        clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: true
                    }
                },
            },
            {
                xtype: 'expressionfieldv2',
                name: 'valueexfield',
                itemId: 'valueexfield',
                labelWidth: 30,
                width: 156,
                hidden: true,
                disabled: true,
                allowBlank: true,
                hiddenTextField: true,
                diySetValue: function (data) {
                    var me = this;
                    if (data) {
                        me.setValue(data['expression']);
                    }
                },
                diyGetValue: function () {
                    var me = this,
                        getValue = me.getValue();
                    return {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "expression": getValue,
                        "expressionEngine": "JavaScript",
                        "resultType": "Number"
                    };
                },
                contentAttributeStore: contextStore,
                commonPartFieldConfig: {
                    uxTextareaContextData: true,
                    defaultValueConfig: {
                        type: 'Number',
                        clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: true
                    }
                },
                textFieldConfig: {
                    hidden: true,
                    disabled: true,
                },
                createBtnConfig: {
                    flex: 1
                },
            },
            {
                xtype: 'button',
                width: 50,
                itemId: 'changeField',
                iconCls: 'icon_refresh',
                componentCls: "btnOnlyIcon",
                tooltip: '切换',
                handler: function (btn) {
                    var {isFixedValue} = me,
                        numberfield = me.getComponent('numberfield'),
                        valueexfield = me.getComponent('valueexfield'),
                        statusGather = [
                            {
                                comp: numberfield,
                                visible: !isFixedValue,
                                disabled: isFixedValue,
                                name: name
                            },
                            {
                                comp: valueexfield,
                                visible: isFixedValue,
                                disabled: !isFixedValue,
                                name: name + 'Expression'
                            }
                        ]

                    statusGather.forEach(item => {
                        var {comp, visible, disabled, name} = item;
                        comp.setVisible(visible);
                        comp.setDisabled(disabled);
                        if (visible) {
                            me.name = name;
                        }
                    })
                    me.isFixedValue = !isFixedValue;
                }
            },
        ];
        me.callParent(arguments);
    }
})