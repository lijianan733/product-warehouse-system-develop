/**
 * @author nan
 * @date 2026/2/6
 * @description TODO
 */
Ext.define("CGP.product_price_merge.view.MappingContainer", {
    extend: 'Ext.container.Container',
    alias: 'widget.mapping_container',
    width: '100%',
    minHeight: 350,
    layout: 'column',
    outputAttributeStore: null,
    inputAttributeStore: null,
    contentAttributeStore: null,
    addNewComp: function (type, targetAttribute, sourceAttribute, config) {
        var me = this;
        var comp = {
            xtype: 'uxfieldset',
            margin: '5 25',
            width: 1250,
            minHeight: 100,
            configType: 'gui',
            targetAttribute: targetAttribute,
            sourceAttribute: sourceAttribute,
            title: `<font style="font-weight: bold;font-size: larger;">输出属性 ${targetAttribute.displayName}(SkuId:${targetAttribute.id}) 和输入属性 ${sourceAttribute.displayName}(SkuId:${sourceAttribute.id}) 的值映射</font>`,
            legendItemConfig: {
                disabledBtn: {
                    hidden: true,
                    disabled: true,
                    isUsable: true,//初始化时，是否是禁用
                },
                deleteBtn: {
                    hidden: false,
                    disabled: false
                }
            },
            extraButtons: {
                addBtn: {
                    xtype: 'button',
                    margin: '-2 0 0 5',
                    tooltip: '新建',
                    componentCls: 'btnOnlyIcon',
                    iconCls: 'icon_create',
                    handler: function (btn) {
                        var fieldSet = btn.ownerCt.ownerCt;
                        fieldSet.addCmp()

                    }
                },
            },
            defaults: {
                margin: '5 25'
            },
            items: [],
            addCmp: function (config) {
                var me = this;
                var targetAttribute = me.targetAttribute;
                var sourceAttribute = me.sourceAttribute;
                var targetAttributeValue = Qpp.CGP.util.createFieldByAttributeV2(targetAttribute.attribute, null, null, targetAttribute.attributeOptions);
                var sourceAttributeValue = Qpp.CGP.util.createFieldByAttributeV2(sourceAttribute.attribute, null, null, sourceAttribute.attributeOptions);
                targetAttributeValue = Ext.Object.merge(targetAttributeValue, {
                    fieldLabel: null,
                    displayField: 'displayName',
                    valueField: 'value',
                    itemId: 'targetValue',
                    emptyText: '属性值',
                    width: 300,
                    value: config?.targetValue
                });
                sourceAttributeValue = Ext.Object.merge(sourceAttributeValue, {
                    fieldLabel: null,
                    displayField: 'displayName',
                    valueField: 'value',
                    itemId: 'sourceValue',
                    emptyText: '属性值',
                    width: 300,
                    value: config?.sourceValue
                });
                me.add({
                    xtype: 'uxfieldcontainer',
                    defaults: {},
                    layout: {
                        type: 'hbox'
                    },
                    bodyStyle: {
                        backgroundColor: 'red'
                    },
                    items: [
                        {
                            xtype: 'button',
                            tooltip: '删除',
                            componentCls: 'btnOnlyIcon',
                            iconCls: 'icon_remove',
                            margin: '2 15 0 5',
                            handler: function (btn) {
                                var container = btn.ownerCt;
                                var fieldset = container.ownerCt;
                                fieldset.remove(container);
                            }
                        },
                        {
                            xtype: 'component',
                            name: 'targetAttribute',
                            itemId: 'targetAttribute',
                            margin: '5 10 0 5',
                            html: `<div style="color: green">属性(${me.targetAttribute.displayName})的值 </div>`
                        },
                        targetAttributeValue,
                        {
                            xtype: 'component',
                            margin: '0 25',
                            html: '<font color="red" style="font-size: x-large;"> = </font>'
                        },
                        {
                            xtype: 'component',
                            name: 'sourceAttribute',
                            itemId: 'sourceAttribute',
                            margin: '5 10 0 5',
                            html: `<div style="color: green"> 属性(${me.sourceAttribute.displayName})的值 </div>`
                        },
                        sourceAttributeValue
                    ]
                });
            },
            listeners: {
                afterrender: function () {
                    var me = this;
                    if (config) {
                        config.rules.map(function (item) {
                            me.addCmp(item);
                        });
                    }
                }
            }
        };
        var comp2 = {
            xtype: 'uxfieldset',
            width: 1250,
            layout: 'fit',
            margin: '5 25',
            configType: 'expression',
            targetAttribute: targetAttribute,
            sourceAttribute: sourceAttribute,
            title: `<font style="font-weight: bold;font-size: larger;">输出属性 ${targetAttribute.displayName}(SkuId:${targetAttribute.id}) 和输入属性 ${sourceAttribute.displayName}(SkuId:${sourceAttribute.id}) 的值映射</font>`,
            legendItemConfig: {
                disabledBtn: {
                    hidden: true,
                    disabled: true,
                    isUsable: true,//初始化时，是否是禁用
                },
                deleteBtn: {
                    hidden: false,
                    disabled: false
                }
            },
            items: [
                {
                    xtype: 'expression_textarea',
                    collapsible: true,
                    margin: '2 25',
                    height: 250,
                    itemId: 'expression_textarea',
                    header: false,
                    region: 'south',
                    split: true,
                    hideCollapseTool: false,
                    labelAlign: 'top',
                    valueType: 'Map',
                    contentAttributeStore: me.contentAttributeStore,
                    btnCfg: {
                        edit: {
                            handler: function (btn) {

                                var expression_textarea = btn.up('[xtype=expression_textarea]');
                                var controller = Ext.create('CGP.common.condition.controller.Controller');
                                var str = expression_textarea.getValue();
                                var expression = controller.splitFunctionBody(str);
                                var diyController = Ext.create('CGP.product_price_merge.controller.Controller');
                                var oneToOneContextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                                    data: []
                                });
                                oneToOneContextStore = diyController.buildContextStore('OneToOne', Ext.StoreMgr.get('allInputAttributeStore'), sourceAttribute, Ext.StoreMgr.get('allOutputAttributeStore'), targetAttribute, oneToOneContextStore);
                                var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', Ext.Object.merge({
                                    animateTarget: btn.el,//动画的起点
                                    initData: expression,
                                    contentAttributeStore: oneToOneContextStore,
                                    saveHandler: function (str) {
                                        var expression = controller.splitFunctionBody(str);
                                        expression_textarea.setValue(expression);
                                    }
                                }, expression_textarea.customConditionWindowCfg));
                                win.show()
                            }

                        }
                    },
                    customConditionWindowCfg: {
                        contentPanel: {
                            skuIdContextPanelCfg: {
                                buildContextStr: function (record) {
                                    return ` ${record.get('key')} `;
                                },
                            },
                            skuCodeContextPanelCfg: {
                                buildContextStr: function (record) {
                                    return record.get('path') + '["' + record.get('code') + '"]';
                                },
                            },
                            specialContextPanelCfg: {
                                buildContextStr: function (record) {
                                    return ` ${record.get('key')} `;
                                },
                            },
                        }
                    },
                    diyGetValue: function (data) {
                        var expression = this.getExpression()
                        return expression;
                    },
                    listeners: {
                        afterrender: function () {
                            var me = this;
                            if (config) {
                                me.setDTO({
                                    clazz: 'com.qpp.cgp.domain.executecondition.InputCondition',
                                    conditionType: 'custom',
                                    operation: {
                                        operations: [],
                                        clazz: 'com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation',
                                        expression: config?.expression?.expression,
                                    }
                                });
                            }
                        }
                    }
                }
            ]
        };
        if (type == 'gui') {
            me.add(comp);
        } else if (type == 'expression') {
            me.add(comp2);
        }
    },
    diyGetValue: function () {
        var me = this;
        var items = me.items.items;
        var arr = [];
        items.map(function (fieldset) {
            if (fieldset.itemId == 'splitbar') {
                //跳过
                return;
            }
            if (fieldset.configType == 'gui') {
                var mapping = {
                    configType: 'gui',
                    sourceAttribute: fieldset.sourceAttribute,
                    targetAttribute: fieldset.targetAttribute,
                    rules: []
                };
                fieldset.items.items.map(function (container) {
                    mapping.rules.push({
                        sourceValue: container.getComponent('sourceValue').getValue(),
                        targetValue: container.getComponent('targetValue').getValue(),
                    });
                });
                arr.push(mapping);
            } else {
                var expression_textarea = fieldset.getComponent('expression_textarea');
                arr.push({
                    configType: 'expression',
                    sourceAttribute: fieldset.sourceAttribute,
                    targetAttribute: fieldset.targetAttribute,
                    expression: expression_textarea.getExpression(),
                });
            }
        });
        return arr;
    },
    diySetValue: function (mappings) {
        var me = this;
        me.suspendLayouts();
        if (mappings) {
            mappings.map(function (item) {
                me.addNewComp(item.configType, item.targetAttribute, item.sourceAttribute, item);
            });
        }
        me.resumeLayouts();
        me.doLayout();
    },
    initComponent: function () {
        var me = this;
        var gridcombo = {
            xtype: 'gridcombo',
            editable: false,
            displayField: 'displayName',
            valueField: 'key',
            allowBlank: false,
            queryMode: 'local',
            matchFieldWidth: false,
            gridCfg: {
                height: 400,
                width: 450,
                columns: [
                    {
                        xtype: 'rownumberer'
                    },
                    {
                        text: i18n.getKey('Sku属性'),
                        flex: 1,
                        renderer: function (value, metadata, record) {
                            var arr = [
                                {
                                    title: 'skuId',
                                    value: record.get('id')
                                },
                                {
                                    title: 'code',
                                    value: record.get('code')
                                },
                                {
                                    title: '显示名',
                                    value: record.get('displayName')
                                }
                            ];
                            return JSCreateHTMLTable(arr);
                        }
                    },
                    {
                        dataIndex: 'valueType',
                        text: i18n.getKey('attribute') + i18n.getKey('valueType'),
                        width: 100,
                        renderer: function (value, metadata, record) {
                            return record.get('attribute').valueType;
                        }
                    },
                    {
                        dataIndex: 'selectType',
                        text: i18n.getKey('selectType'),
                        width: 100,
                        renderer: function (value, metadata, record) {
                            var selectType = record.get('attribute').selectType;
                            metadata.style = `color:${selectType == 'NON' ? 'green' : 'orange'};`;
                            var str = '';
                            if (selectType == 'NON') {
                                str = '输入型';
                            } else if (selectType == 'MULTI') {
                                str = '多选型';
                            } else {
                                str = '单选型';
                            }
                            return str;
                        }
                    }
                ]
            },
        };
        me.items = [
            {
                xtype: 'splitbar',
                width: '100%',
                itemId: 'splitbar',
                items: [
                    {
                        xtype: 'displayfield',
                        value: '<font color="green" style="font-weight: bold">映射规则</font>'
                    },
                    {
                        xtype: 'button',
                        text: '新建',
                        iconCls: 'icon_more',
                        handler: function (btn) {
                            var mappingContainer = btn.ownerCt.ownerCt;
                            var win = Ext.create('Ext.window.Window', {
                                title: '选择属性',
                                modal: true,
                                constrain: true,
                                mappingContainer: mappingContainer,
                                items: [{
                                    xtype: 'errorstrickform',
                                    itemId: 'form',
                                    layout: {
                                        type: 'vbox',
                                        align: 'center',
                                        pack: 'center'
                                    },
                                    defaults: {
                                        margin: '5 25',
                                        allowBlank: false,
                                    },
                                    items: [
                                        {
                                            xtype: 'combo',
                                            itemId: 'configType',
                                            name: 'configType',
                                            fieldLabel: i18n.getKey('配置方式'),
                                            editable: false,
                                            valueField: 'value',
                                            displayField: 'display',
                                            value: 'gui',
                                            store: {
                                                fields: [
                                                    'value', 'display'
                                                ],
                                                data: [
                                                    {
                                                        value: 'gui',
                                                        display: '界面化配置'
                                                    },
                                                    {
                                                        value: 'expression',
                                                        display: '自定义表达式'
                                                    }
                                                ]
                                            }
                                        },
                                        Ext.Object.merge(Ext.clone(gridcombo), {
                                            fieldLabel: '输出属性',
                                            store: me.outputAttributeStore,
                                            name: 'targetAttribute',
                                            itemId: 'targetAttribute',

                                        }),
                                        Ext.Object.merge(Ext.clone(gridcombo), {
                                            fieldLabel: '输入属性',
                                            name: 'sourceAttribute',
                                            itemId: 'sourceAttribute',
                                            store: me.inputAttributeStore,
                                        })]
                                }],
                                bbar: {
                                    xtype: 'bottomtoolbar',
                                    saveBtnCfg: {
                                        handler: function (btn) {
                                            var win = btn.ownerCt.ownerCt;
                                            var form = win.getComponent('form');
                                            if (form.isValid()) {
                                                var data = form.getValue();
                                                win.mappingContainer.addNewComp(data.configType, data.targetAttribute, data.sourceAttribute);
                                                win.close();
                                            }
                                        }
                                    }
                                }
                            });
                            win.show();
                        }
                    }
                ]
            },
        ];
        me.callParent();
    }
})
