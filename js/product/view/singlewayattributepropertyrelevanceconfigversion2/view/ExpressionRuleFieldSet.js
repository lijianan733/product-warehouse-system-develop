/**
 * @Description:
 * @author nan
 * @date 2024/2/7
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.NormalExpressionTextarea',
    'CGP.product.store.AttributeProfile'
])
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ExpressionRuleFieldSet', {
    extend: 'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.DiyFieldSet',
    alias: 'widget.expression_rule_fieldset',
    productId: null,
    title: '值-表达式赋值表',
    layout: 'fit',
    attributeStore: null,
    getValue: function () {
        var me = this;
        var data = me.getComponent('grid').getSubmitValue();
        data = data.map(function (item) {
            /*  item.skuAttribute = {};*/
            //需要额外补充skuAttribute的具体信息
            item.propertyPath.skuAttribute = me.attributeStore.findRecord('id', item.propertyPath.skuAttributeId).getData();
            return item;
        });
        return data;
    },
    setValue: function (data) {
        var me = this;
        me.getComponent('grid').setSubmitValue(data);
    },
    isValid: function () {
        var me = this;
        return me.getComponent('grid').isValid();
    },
    initComponent: function () {
        var me = this;
        var attributeProfileStore = Ext.create('CGP.product.store.AttributeProfile', {
            skuAttributeId: 'skuAttributeId'
        });
        var store = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'propertyPath',
                    type: 'object'
                },
                {
                    name: 'id',
                    type: 'string'
                },
                {
                    name: 'value',
                    type: 'object'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue"
                }
            ],
            data: []
        });
        me.items = [{
            xtype: 'gridfieldwithcrudv2',
            itemId: 'grid',
            name: 'grid',
            disabled: true,
            margin: '5 15',
            allowBlank: false,
            actionCopyHidden: false,
            gridConfig: {
                beforeOpenEditWindowHandler: function () {
                    var grid = this;
                    grid.outSkuAttributes = me.outSkuAttributes;
                },
                outSkuAttributes: [],
                store: store,
                columns: [
                    {
                        text: i18n.getKey('属性'),
                        dataIndex: 'propertyPath',
                        sortable: false,
                        flex: 1,
                        renderer: function (value, metadata, record) {
                            return `profile:<font color="red">${value.attributeProfile.name}</font>; 属性：<font color="green">${value.skuAttributeId}</font>; propertyName:<font color="#6495ed">${value.propertyName}</font>`;
                        }
                    },
                    {
                        xtype: 'atagcolumn',
                        text: i18n.getKey('赋值表达式'),
                        dataIndex: 'value',
                        sortable: false,
                        width: 200,
                        getDisplayName: function (value, metaData, record) {
                            return '<a href="#" style="color: blue;">查看</a>'
                        },
                        clickHandler: function (value, metaData, record) {
                            JSShowExpression(value.calculationExpression, '表达式');
                        }
                    }
                ],
            },
            winConfig: {
                width: 850,
                height: 600,
                layout: 'fit',
                formConfig: {
                    layout: 'vbox',
                    items: [
                        {
                            xtype: 'uxfieldcontainer',
                            fieldLabel: '属性信息',
                            width: 450,
                            height: 120,
                            name: 'propertyPath',
                            itemId: 'propertyPath',
                            defaults: {
                                margin: '5 0 5 50',
                                width: '100%',
                                allowBlank: false
                            },
                            items: [
                                {
                                    xtype: "hiddenfield",
                                    name: 'clazz',
                                    itemId: 'clazz',
                                    value: 'com.qpp.cgp.domain.attributeproperty.PropertyPathDto'
                                },
                                {
                                    xtype: 'gridcombo',
                                    fieldLabel: 'Sku属性',
                                    name: "skuAttributeId",
                                    itemId: 'skuAttributeId',
                                    valueField: 'id',
                                    editable: false,
                                    allowBlank: false,
                                    multiSelect: false,
                                    displayField: 'attributeName',
                                    store: me.attributeStore,
                                    matchFieldWidth: false,
                                    valueType: 'id',//recordData,idReference,id为可选的值类型
                                    gridCfg: {
                                        store: me.attributeStore,
                                        height: 280,
                                        autoScroll: true,
                                        width: 600,
                                        columns: [
                                            {
                                                dataIndex: 'id',
                                                width: 80,
                                                text: i18n.getKey('id')
                                            },
                                            {
                                                dataIndex: 'attribute',
                                                width: 80,
                                                text: i18n.getKey('attributeId'),
                                                renderer: function (value, metadata, record) {
                                                    return value.id;
                                                }
                                            },
                                            {
                                                text: i18n.getKey('displayName'),
                                                dataIndex: 'displayName',
                                                flex: 1,
                                                renderer: function (value, metadata) {
                                                    return value;
                                                }
                                            },
                                            {
                                                dataIndex: 'code',
                                                flex: 1,
                                                text: i18n.getKey('code'),
                                            },
                                            {
                                                dataIndex: 'attribute',
                                                text: i18n.getKey('valueType'),

                                                renderer: function (value, metadata, record) {
                                                    return value.inputType;
                                                }
                                            },
                                        ],
                                    },
                                    listeners: {
                                        change: function (field, newValue, oldValue) {
                                            console.log(arguments);
                                            var id = field.getArrayValue();
                                            var record = field.store.findRecord('id', id);
                                            var propertyName = field.ownerCt.getComponent('propertyName');
                                            var attributeProfile = field.ownerCt.getComponent('attributeProfile');
                                            attributeProfile.setDisabled(false);
                                            attributeProfile.store.proxy.url = adminPath + `api/skuAttributes/${id}/attributeProfiles`;
                                            attributeProfile.store.load();
                                            attributeProfile.setValue('');
                                            propertyName.setDisabled(false);
                                            var property = [
                                                {
                                                    value: 'Value',
                                                    display: 'Value'
                                                },
                                                {
                                                    value: 'Enable',
                                                    display: 'Enable'
                                                },
                                                {
                                                    value: 'Hidden',
                                                    display: 'Hidden'
                                                },
                                                {
                                                    value: 'Required',
                                                    display: 'Required'
                                                },
                                                {
                                                    value: 'ReadOnly',
                                                    display: 'ReadOnly'
                                                }
                                            ];
                                            if (record.get('selectType') == 'NON') {
                                                property = property.concat([
                                                    {
                                                        value: 'EnableOption',
                                                        display: 'EnableOption'
                                                    },
                                                    {
                                                        value: 'HiddenOption',
                                                        display: 'HiddenOption'
                                                    }
                                                ]);
                                            } else {
                                                property = property.concat([
                                                    {
                                                        value: 'saveAccuracy',
                                                        display: 'saveAccuracy'
                                                    },
                                                    {
                                                        value: 'displayAccuracy',
                                                        display: 'displayAccuracy'
                                                    }
                                                ]);
                                            }
                                            propertyName.store.proxy.data = property;
                                            propertyName.store.load();
                                            propertyName.setValue();
                                        }
                                    },
                                    diySetValue: function (data) {
                                        var me = this;
                                        me.setSubmitValue(data + '');
                                    }
                                },
                                {
                                    xtype: 'gridcombo',
                                    fieldLabel: '所属profile',
                                    name: "attributeProfile",
                                    itemId: 'attributeProfile',
                                    displayField: 'name',
                                    valueField: '_id',
                                    haveReset: true,
                                    disabled: true,
                                    editable: false,
                                    valueType: 'recordData',//recordData,idReference,id为可选的值类型
                                    store: attributeProfileStore,
                                    matchFieldWidth: true,
                                    gridCfg: {
                                        store: attributeProfileStore,
                                        maxHeight: 350,
                                        columns: [
                                            {
                                                dataIndex: '_id',
                                                text: i18n.getKey('id')
                                            },
                                            {
                                                dataIndex: 'code',
                                                flex: 1,
                                                text: i18n.getKey('code')
                                            }
                                        ]
                                    },
                                    diySetValue: function (data) {
                                        var me = this;
                                        me.setValue(data);
                                    }
                                },
                                {
                                    xtype: 'combo',
                                    name: 'propertyName',
                                    itemId: 'propertyName',
                                    fieldLabel: 'propertyName',
                                    displayField: 'display',
                                    valueField: 'value',
                                    disabled: true,
                                    editable: false,
                                    store: {
                                        xtype: 'store',
                                        fields: ['display', 'value'],
                                        data: []
                                    },
                                },
                            ],
                            diySetValue: function (data) {
                                var me = this;
                                me.setValue(data);
                            },
                            diyGetValue: function () {
                                var data = this.getValue();
                                return data;
                            }
                        },
                        {
                            xtype: 'normal_expression_textarea',
                            fieldLabel: i18n.getKey('值表达式'),
                            name: 'value',
                            itemId: 'value',
                            allowBlank: false,
                            width: '100%',
                            flex: 1,
                            toolbarCfg: {
                                displayBtn: {
                                    xtype: 'displayfield',
                                    value: '<font color="red" style="font-weight: bold">属性映射配置中,选项类型的属性值,不管单选还是多选,返回值必须为数组类型格式,如[选项Id]</font>'
                                }
                            },
                            diySetValue: function (data) {
                                var me = this;
                                var str = data?.calculationExpression;
                                var expression = me.controller.splitFunctionBody(str);
                                me.setValue(expression)
                            },
                            diyGetValue: function () {
                                var me = this;
                                var data = me.getValue();
                                data = me.controller.buildCompleteFunction(data);
                                return {
                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.CalculationTemplateValue",
                                    calculationExpression: data
                                };
                            },
                        }
                    ]
                }
            }
        }];
        me.callParent();
    }
})
