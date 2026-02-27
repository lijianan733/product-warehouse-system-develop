/**
 * Created by miao on 2021/6/20.
 */
Ext.Loader.syncRequire([
    'CGP.common.field.MultiLanguageField'
])
Ext.define("CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.view.ValueContainer", {
    extend: "Ext.form.Panel",
    alias: 'widget.value_container',
    layout: 'vbox',
    allowBlank: true,
    border: 0,
    fieldDefaults: {
        allowBlank: false
    },
    controller: null,
    initComponent: function () {
        var me = this;
        var selectType = me.controller.selectType;
        var contentAttributeStore = Ext.data.StoreManager.lookup('contentAttributeStore');
        var arr = contentAttributeStore.proxy.data;
        //构建本地store筛选掉id的类型数据
        var locationStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            proxy: {
                type: 'memory',
                reader: {
                    type: 'json',
                    idProperty: '_id'//一般不要用key,处理没指定时，会自动加上id字段,可以写别的
                },
            },
            data: arr.filter(function (item) {
                return item.keyType != "skuId";
            })
        });
        var itemsComp = {
            String: {
                xtype: 'textfield',
            },
            Number: {
                xtype: 'numberfield',
            },
            Boolean: {
                xtype: 'booleancombo',
            }
        }
        me.items = [
            {
                xtype: 'radiogroup',
                name: 'clazz',
                columns: 2,
                width: 450,
                vertical: true,
                fieldLabel: i18n.getKey('值类型'),
                items: [
                    {
                        boxLabel: i18n.getKey('FixValue'),
                        name: 'clazz',
                        inputValue: 'com.qpp.cgp.domain.executecondition.operation.value.FixValue',
                        checked: true
                    },
                    {
                        boxLabel: i18n.getKey('CalculationTemplateValue'),
                        name: 'clazz',
                        inputValue: 'com.qpp.cgp.domain.executecondition.operation.value.CalculationTemplateValue'
                    }
                ],
                relationComp: ['FixValue', 'CalculationTemplateValue'],
                listeners: {
                    change: function (comp, newValue, oldValue) {
                        var valueContainer = comp.ownerCt;
                        comp.relationComp.forEach(function (item) {
                            var currentComp = valueContainer.getComponent(item);
                            if (newValue?.clazz.indexOf(currentComp.itemId) > 0) {
                                currentComp.show();
                                currentComp.enable();
                            } else {
                                currentComp.hide();
                                currentComp.disable()
                            }
                        })
                    }
                }
            },
            Ext.Object.merge({
                name: 'value',
                itemId: 'FixValue',
                allowBlank: true,
                fieldLabel: i18n.getKey('value'),
                width: 450,
            }, itemsComp[selectType]),
            {
                xtype: 'fieldcontainer',
                itemId: 'CalculationTemplateValue',
                name: 'calculationExpression',
                fieldLabel: i18n.getKey('value'),
                hidden: true,
                layout: {
                    type: 'vbox',
                },
                width: 650,
                items: [
                    {
                        xtype: 'uxtextarea',
                        name: 'calculationExpression',
                        itemId: 'calculationExpression',
                        grow: true,
                        width: '100%',
                        flex: 1,
                        allowBlank: false,
                        textareaConfig: {
                            grow: true,
                            minHeight: 80,
                            height: null,
                            anchor: '100%'
                        },
                        toolbarConfig: {
                            items: [
                                {
                                    xtype: 'combo',
                                    displayField: 'displayName',
                                    valueField: 'key',
                                    editable: false,
                                    itemId: 'field_attr',
                                    relativeText: 'field_attr',
                                    matchFieldWidth: true,
                                    haveReset: true,
                                    flex: 1,
                                    allowBlank: true,
                                    store: locationStore,
                                    emptyText: '产品属性上下文',
                                    tipInfo: JSUbbToHtml('当前值约束类型为: ' + selectType + ';<br>multiLanguageAttrs["code"]代表取指定属性的多语言值'),
                                    listeners: {
                                        change: function (comp, newValue, oldValue) {
                                            var textValue = '';
                                            var textComp = comp.ownerCt.ownerCt;
                                            var calculationTemplateValue = textComp.ownerCt;
                                            var displayfield = calculationTemplateValue.getComponent('displayfield');
                                            displayfield.setVisible(false);
                                            if (newValue) {
                                                var skuAttribute = locationStore.findRecord('key', newValue),
                                                    paramStr = '';
                                                var valueType = skuAttribute.data.valueType;
                                                selectType !== valueType && function () {
                                                    displayfield.setVisible(true);
                                                    displayfield.setValue('该选项的值类型为' + valueType + ';不符合当前的值类型约束' + selectType);
                                                    setTimeout(() => displayfield.setVisible(false), 5000);
                                                }();
                                                var attrCode = skuAttribute.data.code;
                                                paramStr = `multiLanguageAttrs["${attrCode}"]`;
                                                if (newValue === 'qty') {
                                                    paramStr = "lineItems[0].qty";
                                                }
                                                textValue = '';
                                                if (textComp.getValue()) {
                                                    textValue = textComp.getValue() + ' + ' + paramStr;
                                                } else {
                                                    textValue = paramStr;
                                                }
                                                textComp.setValue(textValue);
                                            } else {
                                                textComp.setValue(null);
                                            }
                                        },
                                    }
                                },
                                {
                                    xtype: 'multilanguagefield',
                                    flex: 1,
                                    resourceType: 'ComposingConfig',
                                    emptyText: '排版文字多语言',
                                    tipInfo: JSUbbToHtml('使用如下格式：multiLanguageKeys["多语言key"],<br>来取对应排版的多语言文本'),
                                    listeners: {
                                        change: function (comp, newValue, oldValue) {
                                            var textValue = comp.getSubmitValue()[0];
                                            textValue = `multiLanguageKeys['${textValue}']`;
                                            if (textValue) {
                                                var textComp = comp.ownerCt.ownerCt;
                                                var textarea = textComp.getTextarea();
                                                var oldText = textarea.getValue();
                                                // 获取输入框当前选中的文本范围
                                                if (oldText) {
                                                    textarea.setValue(oldText + ' + ' + textValue);
                                                } else {
                                                    textarea.setValue(textValue);
                                                }
                                            }
                                        },
                                    }

                                }
                            ]
                        }
                    },
                    {
                        xtype: 'displayfield',
                        itemId: 'displayfield',
                        hidden: true,
                        fieldStyle: 'background-color: red'
                    },
                ]
            }
        ];
        me.callParent(arguments);
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.allowBlank) {
            return true;
        }
        me.items.items.forEach(function (item) {
            if (item.rendered && !item.hidden) {
                if (item.name == 'calculationExpression' && item.getComponent('calculationExpression').isValid() == false) {
                    isValid = false;
                } else if (item.name != 'calculationExpression' && item.isValid() == false) {
                    isValid = false;
                }
            }
        });
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                if (item.name == 'calculationExpression') {
                    item.getComponent('calculationExpression').setValue(data[item.name])
                } else if (item.name == 'clazz') {
                    item.setValue({'clazz': data[item.name]});
                } else {
                    item.setValue(data[item.name])
                }
            }
        })
    },
    getValue: function () {
        var me = this, data = {};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if (!item.hidden && item.name) {
                if (item.name == 'calculationExpression') {
                    data[item.name] = item.getComponent('calculationExpression').getValue();
                } else if (item.name == 'clazz') {
                    data[item.name] = item.getValue()?.clazz;
                } else {
                    data[item.name] = item.getValue();
                }
            }
        });
        return data;
    }
});
