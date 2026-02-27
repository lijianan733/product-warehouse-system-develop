/**
 * Created by nan on 2020/1/7.
 */
Ext.Loader.syncRequire([
    'CGP.common.conditionv2.view.KeyToConditionGrid',
    'CGP.common.field.MultiLanguageField'
])
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.PageContentConfig', {
    extend: 'Ext.panel.Panel',
    layout: 'fit',
    recordId: null,
    itemId: 'pageContentConfig',
    productConfigDesignId: null,
    productBomConfigId: null,
    /**
     * 由于最终要组成args.context["pcTotalCount"][0]格式，
     * @returns {CGP.common.condition.store.ContentAttributeStore}
     */
    getDiyContentStore: function () {
        var diyContextData = [];
        diyContextData.push({
            key: 'pcTotalCount',
            type: 'attribute',//无实际作用
            valueType: 'String',
            selectType: 'NOM',
            attrOptions: [],
            required: false,
            isDesc: false,//是否为Design属性
            isSku: false,//boolean
            displayName: 'PC数量',
            path: 'args.context["pcTotalCount"]',//该属性在上下文中的路径
            keyType: 'custom',//不知道算啥分类
            code: 'pcTotalCount',
            attributeInfo: {
                id: 'pcTotalCount',
                displayName: 'pcTotalCount',
                code: 'pcTotalCount'
            },
            name: 'pcTotalCount',
            id: 'pcTotalCount',
            allowArgsToAttrs: false,//是否允许转成attrs
        });
        var diyContentStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            data: diyContextData
        });
        return diyContentStore;
    },
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('pageContentConfig');
        var diyContentStore = me.getDiyContentStore();
        var form = {
            xtype: 'errorstrickform',
            isValidForItems: true,
            border: false,
            itemId: 'form',
            padding: '10 0 0 10',
            header: false,
            defaults: {
                width: 500,
            },
            autoScroll: true,
            items: [
                {
                    xtype: 'uxfieldset',
                    name: 'pageContentRange',
                    itemId: 'pageContentRange',
                    /*      disabled: true,
                          hidden: true,*/
                    title: i18n.getKey('pageContentRange'),
                    defaults: {
                        margin: '10 0 5 50',
                        allowBlank: true,
                        width: '100%',
                    },
                    legendItemConfig: {
                        disabledBtn: {
                            hidden: false,
                            disabled: false,
                            isUsable: false,//初始化时，是否是禁用
                        },
                        deleteBtn: {
                            hidden: true,
                            disabled: true
                        },
                    },
                    items: [
                        {
                            fieldLabel: i18n.getKey('rangeType'),
                            xtype: 'combo',
                            valueField: 'value',
                            editable: false,
                            displayField: 'name',
                            queryMode: 'local',
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    'name', 'value'
                                ],
                                data: [
                                    {name: 'Fix', value: 'FIX'},
                                    {name: 'Range', value: 'RANGE'}
                                ]
                            }),
                            listeners: {
                                change: function (comp, newValue, oldValue) {
                                    var fieldContainer = comp.ownerCt;
                                    var maxExpression = fieldContainer.getComponent('maxExpression');
                                    var minExpression = fieldContainer.getComponent('minExpression');
                                    if (newValue == 'FIX' && maxExpression) {
                                        minExpression.setFieldLabel('value');
                                        fieldContainer.remove(maxExpression)
                                    } else if (newValue == 'RANGE' && !maxExpression) {
                                        minExpression.setFieldLabel('minExpression');
                                        fieldContainer.add(
                                            {
                                                fieldLabel: i18n.getKey('maxExpression'),
                                                xtype: 'textarea',
                                                itemId: 'maxExpression',
                                                name: 'maxExpression'
                                            }
                                        )
                                    }
                                }
                            },
                            value: 'RANGE',
                            name: 'rangeType'
                        },
                        {
                            xtype: 'hiddenfield',
                            name: 'clazz',
                            itemId: 'clazz',
                            diyGetValue: function () {
                                return 'com.qpp.cgp.domain.bom.QuantityRange';
                            }
                        },
                        {
                            fieldLabel: i18n.getKey('minExpression'),
                            xtype: 'textarea',
                            height: 80,
                            itemId: 'minExpression',
                            name: 'minExpression'
                        },
                        {
                            fieldLabel: i18n.getKey('maxExpression'),
                            xtype: 'textarea',
                            height: 80,
                            itemId: 'maxExpression',
                            name: 'maxExpression'
                        }
                    ],
                    isValid: function () {
                        return true;
                    }
                },
                {
                    xtype: 'uxtextarea',
                    allowBlank: true,
                    height: 150,
                    havePreView: false,
                    name: 'pageContentIndexExpression',
                    itemId: 'pageContentIndexExpression',
                    showJsonDataWindowConfig: {
                        showValue: true,
                    },
                    configData: {
                        context: {
                            '产品属性Id(A)': '属性值',
                            '产品属性Id(B)': '属性值',
                            "产品属性Id(C)": {
                                'length': '属性值',
                                'width': '属性值'
                            },
                            "产品属性Id(D)": [
                                '属性值1', '属性值2'
                            ]
                        }
                    },
                    extraTools: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('表达式模板'),
                            iconCls: 'icon_tool', //your iconCls here
                            scope: this,
                            tooltip: '表达式模板',
                            overflowText: '表达式模板',
                            handler: function () {
                                JSShowJsonData({}, '表达式模板');
                            }
                        }
                    ],
                    fieldLabel: i18n.getKey('pageContent IndexExpression'),
                    tipInfo: 'function expression(index, args) {if (args.pcQty == 1) {return 0;} else if (args.pcQty != 1) {return args.pciIndex;}}',
                    listeners: {
                        afterrender: function (comp) {
                            var toolbar = comp.down('toolbar');
                            toolbar.add('->');
                            toolbar.add({
                                xtype: 'button',
                                text: i18n.getKey('使用默认表达式'),
                                handler: function () {
                                    comp.setValue('function expression(index, args) {if (args.pcQty == 1) {return 0;} else if (args.pcQty != 1) {return args.pciIndex;}}');
                                },
                                scope: this,
                                tooltip: '使用默认表达式',
                                overflowText: '使用默认表达式'
                            });
                        }
                    }
                },
                {
                    name: 'pageContentQty',
                    xtype: 'valueexfield',
                    allowBlank: true,
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        expressionConfig: {//配置最里层的表达式编写组件配置
                            contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
                        },
                        defaultValueConfig: {
                            type: 'Number',
                            typeSetReadOnly: true
                        }
                    },
                    fieldLabel: 'pageContentQty',
                    itemId: 'pageContentQty'
                },
                {
                    xtype: 'uxfieldset',
                    title: 'pc显示名称',
                    itemId: 'pcDisplayNameConfig',
                    name: 'pcDisplayNameConfig',
                    width: 800,
                    legendItemConfig: {
                        disabledBtn: {
                            hidden: false,
                            disabled: false,
                            isUsable: false,//初始化时，是否是禁用
                        },
                    },
                    defaults: {
                        allowBlank: false,
                        width: 450,
                    },
                    items: [
                        {
                            xtype: 'combo',
                            name: "clazz",
                            fieldLabel: i18n.getKey('clazz'),
                            itemId: 'clazz',
                            editable: false,
                            displayField: 'display',
                            valueField: 'value',
                            value: 'com.qpp.cgp.domain.bom.runtime.pc.IndexDisplayName',
                            store: {
                                xtype: 'store',
                                fields: ['value', 'display'],
                                //com.qpp.cgp.domain.bom.runtime.pc.IndexDisplayName
                                //com.qpp.cgp.domain.bom.runtime.pc.ExpressionDisplayName
                                data: [
                                    {
                                        value: 'com.qpp.cgp.domain.bom.runtime.pc.IndexDisplayName',
                                        display: i18n.getKey('简单模式')
                                    },
                                    {
                                        value: 'com.qpp.cgp.domain.bom.runtime.pc.ExpressionDisplayName',
                                        display: i18n.getKey('复杂模式')
                                    }
                                ]
                            },
                            mapping: {
                                'common': ['clazz'],
                                'com.qpp.cgp.domain.bom.runtime.pc.IndexDisplayName': ['needReplace', 'languageKey'],
                                'com.qpp.cgp.domain.bom.runtime.pc.ExpressionDisplayName': ['needReplace', 'languageKeys', 'expression'],

                            },
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    var me = this;
                                    var fieldSet = me.ownerCt;
                                    if (newValue) {
                                        fieldSet.items.items.map(function (item) {
                                            if (Ext.Array.contains(['clazz'], item.itemId)) {

                                            } else if (Ext.Array.contains(field.mapping[newValue], item.itemId)) {
                                                item.setVisible(true);
                                                item.setDisabled(false);
                                            } else {
                                                item.setVisible(false);
                                                item.setDisabled(true);
                                            }
                                        });
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'multilanguagefield',
                            name: "languageKey",
                            itemId: 'languageKey',
                            tipInfo: '会根据PC的顺序，使用该配置的值组成PC的显示名<br>' +
                                '其多语言key对应的值格式如：Card_${index}',
                            fieldLabel: i18n.getKey('PC显示名模板')
                        },
                        {
                            xtype: 'booleancombo',
                            name: 'needReplace',
                            itemId: 'needReplace',
                            fieldLabel: '显示名是否显示index后缀',
                            value: true,
                            tipInfo: '为是时，为PC显示名模板中的index占位符替换PC具体index<br>'
                                + '为否时，不替换模板中的index占位符',
                        },
                        {
                            xtype: 'arraydatafield',
                            fieldLabel: i18n.getKey('PC显示名模板列表'),
                            name: "languageKeys",
                            tipInfo: '该项配置的值会被自定义PC显示名规则中使用,作为运行上下文变量',
                            itemId: 'languageKeys',
                            hidden: true,
                            disabled: true,
                            editable: false,
                            width: '100%',
                            height: 100,
                            allowBlank: false,
                            resultType: 'Array',//该组件获取结果和设置值的数据类型
                            diyInputComponent: [
                                {
                                    xtype: 'multilanguagefield',
                                    name: "languageKey",
                                    itemId: 'languageKey',
                                    allowBank: true,
                                    width: 350,
                                    margin: '5 25'
                                }
                            ],
                            listeners: {
                                change: function () {
                                    var me = this;
                                    var arrData = me.getValue();
                                    var expression = me.ownerCt.getComponent('expression');
                                    var contentAttributeStore = expression.contentAttributeStore;
                                    var proxyData = contentAttributeStore.proxy.data;
                                    //清掉以前所有，
                                    proxyData = proxyData.filter(function (item) {
                                        if (item.multiLanguageKey == true) {
                                            return false;
                                        } else {
                                            return true;
                                        }
                                    });
                                    //重新添加
                                    arrData.map(function (item, index) {
                                        var str = item + `[${index}]`;
                                        //languageKeys
                                        proxyData.push({
                                            multiLanguageKey: true,//标识是否为多语言的上下文
                                            key: item,
                                            type: 'attribute',//无实际作用
                                            valueType: 'String',
                                            selectType: 'NOM',
                                            attrOptions: [],
                                            required: false,
                                            isDesc: false,//是否为Design属性
                                            isSku: false,//boolean
                                            displayName: 'PC模板_' + item,
                                            path: `args.context["languageKeys"][${index}]`,//该属性在上下文中的路径
                                            keyType: 'custom',//不知道算啥分类
                                            code: item,
                                            attributeInfo: {
                                                id: `args.context["languageKeys"][${index}]`,
                                                name: item,
                                                code: item,
                                                displayName: item,
                                                selectType: 'NON',
                                                valueType: 'String'
                                            },
                                            name: item,
                                            id: item,
                                            allowArgsToAttrs: false,//是否允许转成attrs
                                        })
                                    });
                                    contentAttributeStore.proxy.data = proxyData;
                                    contentAttributeStore.load();
                                    console.log(arguments)
                                }
                            }
                        },
                        {
                            xtype: 'expression_textarea',
                            height: 250,
                            width: '100%',
                            name: 'expression',
                            itemId: 'expression',
                            hidden: true,
                            disabled: true,
                            allowBlank: false,
                            valueType: 'Array',//默认都是使用为条件表达式
                            fieldLabel: '自定义PC显示名规则',
                            tipInfo: '返回一个数组，数组中每一项都是PC的显示名',
                            contentAttributeStore: diyContentStore,
                            textareaCfg: {
                                height: 200,
                            },
                            customConditionWindowCfg: {
                                contentPanel: {
                                    skuIdContextPanelCfg: {
                                        hidden: true,
                                    },
                                    customContextPanelCfg: {
                                        buildContextStr: function (record) {
                                            return record.get('path');
                                        },
                                    }
                                }
                            },
                            diySetValue: function (data) {
                                var me = this;
                                var expression = data?.expression || '';
                                expression = me.controller.splitFunctionBody(expression);
                                me.setValue(expression)
                            },
                            diyGetValue: function () {
                                return this.getExpression();
                            }
                        }
                    ]
                }
            ]
        };
        me.items = [form];
        me.callParent(arguments);
    },
    /**
     * 设置值
     * pageContentRange里面的最大最小值为空数据时，不显示整个组件
     * @param data
     */
    setValue: function (data) {
        var me = this;

        var form = me.down('form');
        form.setValue(data);
    },
    isValid: function () {
        var me = this;
        if (me.rendered) {
            var form = me.down('form');
            return form.isValid();
        } else {
            return true;
        }

    },
    getValue: function () {
        var me = this;
        var form = me.down('form');
        if (form.rendered == false) {
            return null;
        } else {
            return form.getValue();
        }
    }
})
