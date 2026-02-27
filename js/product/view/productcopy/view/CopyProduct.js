/**
 * @author xiu
 * @date 2023/12/19
 */
Ext.define('CGP.product.view.productcopy.view.CopyProduct', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.copy_product',
    autoScroll: true,
    defaults: {
        margin: '10 25 40 25',
        allowBlank: false,
        collapsible: true,
        defaults: {
            xtype: 'textfield',
            labelWidth: 150,
            margin: '5 0 3 30',
            width: '70%',
            allowBlank: false
        },
    },
    layout: 'vbox',
    diyGetValue: function () {
        const me = this,
            result = {},
            items = me.items.items;

        items.forEach(item => {
            const {name, hidden} = item;
            const value = (item.diyGetValue) ? (item.diyGetValue()) : (item.getValue()),
                nameGather = {
                    sourceConfig: function () {
                        Ext.Object.merge(result, value);
                    },
                    productInfo: function () {
                        result[name] = value;
                    },
                    parameters: function () {
                        result[name] = value;
                    },
                };
            (!hidden) && nameGather[name]();
        })

        function dataSplitting(result) {
            const {copyScope, copyStrategy} = result
            result.strategyInfo = {
                copyScope,
                copyStrategy
            }
            delete result.copyScope;
            delete result.copyStrategy;
            return result;
        }

        return dataSplitting(result);
    },
    isVersionProductAttribute: function (versionProductAttributeId) {
        const me = this,
            sourceConfig = me.getComponent('sourceConfig'),
            copyScope = sourceConfig.getComponent('copyScope'),
            versionedProductAttributeId = sourceConfig.getComponent('versionedProductAttributeId');
        if (versionProductAttributeId) {
            copyScope.setReadOnly(true);
            copyScope.setValue('ATTRIBUTE_VERSION');
            copyScope.setFieldStyle('background-color: silver');

            versionedProductAttributeId.setReadOnly(true);
            versionedProductAttributeId.setInitialValue([versionProductAttributeId]);
            versionedProductAttributeId.setFieldStyle('background-color: silver');
        }
    },
    initComponent: function () {
        var me = this,
            {controller, params} = me,
            {
                name,
                isSku,
                productId,
                versionProductAttributeId
            } = params;

        // 获取产品属性
        const productAttributeVersionStore = Ext.create('CGP.productattributeversion.store.ProductAttributeVersionStore', {
                params: {
                    filter: Ext.JSON.encode([{
                        "name": "product._id",
                        "value": productId,
                        "type": "number"
                    }])
                }
            }),
            // 获取产品
            productStore = Ext.create("Ext.data.Store", {
                fields: [
                    {
                        name: 'id',
                        type: 'number'
                    },
                    {
                        name: 'name',
                        type: 'string'
                    },
                    {
                        name: 'isSku',
                        type: 'boolean'
                    },
                    {
                        name: 'displayName',
                        type: 'string',
                    }
                ],
                data: [
                    {
                        id: productId,
                        name: name,
                        isSku: isSku,
                        displayName: `${name}<${productId}>`
                    },
                ]
            });

        me.items = [
            {
                xtype: 'uxfieldset',
                layout: 'vbox',
                padding: '10',
                width: 700,
                name: 'sourceConfig',
                itemId: 'sourceConfig',
                title: i18n.getKey('源配置'),
                items: [
                    { //√
                        xtype: 'gridcombo',
                        itemId: 'productId',
                        name: 'productId',
                        displayField: 'displayName',
                        valueField: 'id',
                        readOnly: true,
                        editable: false,
                        allowBlank: true,
                        matchFieldWidth: false,
                        fieldLabel: i18n.getKey('源产品'),
                        fieldStyle: 'background-color: silver',
                        store: productStore,
                        diyGetValue: function () {
                            var me = this,
                                result = null,
                                value = me.getValue();

                            Object.keys(value).forEach(objItem => {
                                result = objItem;
                            })
                            return result;
                        },
                        filterCfg: {
                            height: 50,
                            defaults: {
                                width: 160,
                                labelWidth: 30,
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    hideTrigger: true,
                                    isLike: false,
                                    name: 'id',
                                    itemId: 'id',
                                    fieldLabel: i18n.getKey('id'),
                                },
                                {
                                    xtype: 'textfield',
                                    hideTrigger: true,
                                    isLike: false,
                                    name: 'sku',
                                    itemId: 'sku',
                                    fieldLabel: i18n.getKey('sku'),
                                }
                            ]
                        },
                        gridCfg: {
                            store: productStore,
                            height: 250,
                            width: 700,
                            columns: [
                                {
                                    dataIndex: 'id',
                                    width: 120,
                                    text: i18n.getKey('id'),
                                    renderer: function (value, mateData, record) {
                                        return value;
                                    }
                                },
                                {
                                    dataIndex: 'name',
                                    width: 200,
                                    text: i18n.getKey('name'),
                                    renderer: function (value, mateData, record) {
                                        return value;
                                    }
                                },
                                {
                                    dataIndex: 'sku',
                                    flex: 1,
                                    text: i18n.getKey('sku'),
                                    renderer: function (value, mateData, record) {
                                        return value;
                                    }
                                }
                            ]
                        },
                        listeners: {
                            afterrender: function (comp) {
                                comp.setValue({
                                    id: productId,
                                    name: name,
                                    isSku: isSku,
                                    displayName: `${name}<${productId}>`
                                },);
                            },
                            change: function (combo, newValue) {
                                const fieldset = combo.ownerCt,
                                    panel = fieldset.ownerCt,
                                    productInfo = panel.getComponent('productInfo'),
                                    productSku = productInfo.getComponent('sku'),
                                    copyScope = fieldset.getComponent('copyScope');

                                Object.keys(newValue).forEach(objItem => {
                                    const {isSku} = newValue[objItem],
                                        typeGather = {
                                            true: function () {
                                                productSku.setVisible(true);
                                                productSku.setDisabled(false);
                                                copyScope.setValue('ALL');
                                                copyScope.setReadOnly(true);
                                                copyScope.setFieldStyle('background-color: silver');
                                            },
                                            false: function () {
                                                productSku.setVisible(false);
                                                productSku.setDisabled(true);
                                                copyScope.setReadOnly(false);
                                                copyScope.setFieldStyle('background-color: white');
                                            }
                                        };

                                    typeGather[!!isSku]();
                                })
                            }
                        },
                    },
                    { //√
                        xtype: 'combo',
                        itemId: 'copyScope',
                        name: 'copyScope',
                        store: Ext.create("Ext.data.Store", {
                            fields: [
                                {name: 'name', type: 'string'},
                                {name: 'value', type: 'string'}
                            ],
                            data: [
                                {name: '属性版本', value: 'ATTRIBUTE_VERSION'},
                                {name: '全产品', value: 'ALL'}
                            ]
                        }),
                        valueField: 'value',
                        displayField: 'name',
                        fieldLabel: i18n.getKey('复制范围'),
                        editable: false,
                        allowBlank: false,
                        fieldStyle: `background-color: ${isSku ? 'silver' : 'white'}`,
                        listeners: {
                            afterrender: function (combo) {
                                combo.setValue('ALL');
                            },
                            change: function (combo, newValue) {
                                const fieldset = combo.ownerCt,
                                    panel = fieldset.ownerCt.ownerCt,
                                    copyStrategy = fieldset.getComponent('copyStrategy'),
                                    versionedProductAttributeId = fieldset.getComponent('versionedProductAttributeId'),
                                    viewConfigIds = fieldset.getComponent('viewConfigIds'),
                                    toolbar = panel.getDockedItems('toolbar[dock="top"]')[0],
                                    submit = toolbar.getComponent('submit'),
                                    nextStep = toolbar.getComponent('nextStep'),
                                    showStepCount = toolbar.getComponent('showStepCount'),
                                    compGather = [versionedProductAttributeId, viewConfigIds],
                                    typeGather = {
                                        ALL: function () {
                                            compGather.forEach(item => {
                                                item.setVisible(false);
                                                item.setDisabled(true);
                                            })
                                            submit.getType = 'ALL';
                                            submit.setVisible(true);
                                            nextStep.setVisible(false);
                                            copyStrategy.setValue('NONE');
                                            copyStrategy.setFieldStyle('background-color: silver');
                                            copyStrategy.setReadOnly(true);
                                            showStepCount.diySetValue(0, 1);
                                        },
                                        ATTRIBUTE_VERSION: function () {
                                            compGather.forEach(item => {
                                                item.setVisible(true);
                                                item.setDisabled(false);
                                            })
                                            submit.getType = 'ATTRIBUTE_VERSION';
                                            submit.setVisible(false);
                                            nextStep.setVisible(true);
                                            copyStrategy.setFieldStyle('background-color: white');
                                            copyStrategy.setReadOnly(false);
                                            showStepCount.diySetValue(0, 3)
                                        },
                                    };

                                typeGather[newValue]();
                            }
                        }
                    },
                    { //√
                        xtype: 'gridcombo',
                        itemId: 'versionedProductAttributeId',
                        name: 'versionedProductAttributeId',
                        displayField: 'displayName',
                        valueField: '_id',
                        allowBlank: false,
                        editable: false,
                        matchFieldWidth: false,
                        fieldLabel: i18n.getKey('属性版本'),
                        store: productAttributeVersionStore,
                        diyGetValue: function () {
                            var me = this,
                                result = null,
                                value = me.getValue();

                            Object.keys(value).forEach(objItem => {
                                result = value[objItem]['_id'];
                            })
                            return result;
                        },
                        gridCfg: {
                            store: productAttributeVersionStore,
                            width: 500,
                            height: 300,
                            allowScroll: true,
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    width: 45,
                                },
                                {
                                    dataIndex: 'version',
                                    width: 120,
                                    text: i18n.getKey('版本'),
                                    renderer: function (value, mateData, record) {
                                        return value;
                                    }
                                },
                                {
                                    dataIndex: 'status',
                                    width: 200,
                                    text: i18n.getKey('状态'),
                                    renderer: function (value, mateData, record) {
                                        const statusGather = {
                                            DRAFT: '草稿',
                                            TEST: '测试',
                                            RELEASE: '上线',
                                        };

                                        return statusGather[value];
                                    }
                                },
                                {
                                    dataIndex: 'remark',
                                    flex: 1,
                                    text: i18n.getKey('备注'),
                                    renderer: function (value, mateData, record) {
                                        return value;
                                    }
                                }
                            ],
                            bbar: {
                                xtype: 'pagingtoolbar',
                                store: productAttributeVersionStore,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                emptyMsg: i18n.getKey('noData')
                            }
                        },
                        listeners: {
                            change: function (radioGroup, newValue, oldValue, eOpts) {
                                const {operator} = newValue,
                                    fieldset = radioGroup.ownerCt,
                                    form = fieldset.ownerCt,
                                    panel = form.ownerCt,
                                    resultPage = panel.getComponent('resultPage'),
                                    parameters = form.getComponent('parameters'),
                                    parametersV2 = resultPage.getComponent('parameters'),
                                    versionedProductAttributeId = Object.keys(newValue)[0],
                                    managerskuattributeController = Ext.create('CGP.product.view.managerskuattribute.controller.Controller');

                                // 渲染描述属性
                                if (versionedProductAttributeId) {
                                    parameters.removeAll();
                                    const descriptionUrl = adminPath + `api/productDescriptionAttributes/versionedProductAttributes/${versionedProductAttributeId}`,
                                        descriptionAttribute = controller.getQuery(descriptionUrl);

                                    descriptionAttribute?.forEach(item => {
                                        parameters.add(
                                            managerskuattributeController.createConditionComp(item, false)
                                        )
                                        parametersV2.add(
                                            managerskuattributeController.createConditionComp(item, false)
                                        )
                                    })
                                }

                            }
                        }
                    },
                    { //√
                        xtype: 'radiogroup',
                        itemId: 'viewConfigIds',
                        name: 'viewConfigIds',
                        fieldLabel: i18n.getKey('产品配置范围'),
                        items: [
                            {
                                boxLabel: '选择bom版本',
                                name: 'operator',
                                inputValue: 'SELECTBOM',
                                checked: true
                            },
                            {
                                boxLabel: '全部产品配置',
                                name: 'operator',
                                inputValue: 'ALL'
                            },
                        ],
                        listeners: {
                            change: function (radioGroup, newValue, oldValue, eOpts) {
                                const {operator} = newValue,
                                    fieldset = radioGroup.ownerCt,
                                    panel = fieldset.ownerCt.ownerCt,
                                    toolbar = panel.getDockedItems('toolbar[dock="top"]')[0],
                                    submit = toolbar.getComponent('submit'),
                                    nextStep = toolbar.getComponent('nextStep'),
                                    showStepCount = toolbar.getComponent('showStepCount'),
                                    operatorGather = {
                                        ALL: function () {
                                            submit.getType = 'ALL';
                                            submit.setVisible(true);
                                            nextStep.setVisible(false);
                                            showStepCount.diySetValue(0, 1);
                                        },
                                        SELECTBOM: function () {
                                            submit.getType = 'ATTRIBUTE_VERSION';
                                            submit.setVisible(false);
                                            nextStep.setVisible(true);
                                            showStepCount.diySetValue(0, 3)
                                        },
                                    }

                                if (newValue) {
                                    operatorGather[operator]();
                                }

                            }
                        }
                    },
                    { //√
                        xtype: 'combo',
                        name: 'copyStrategy',
                        itemId: 'copyStrategy',
                        store: Ext.create("Ext.data.Store", {
                            fields: [
                                {name: 'name', type: 'string'},
                                {name: 'value', type: 'string'}
                            ],
                            data: [
                                {name: '改变尺寸', value: 'DYNAMIC_ZIE'},
                                {name: '完全复制', value: 'NONE'}
                            ]
                        }),
                        valueField: 'value',
                        displayField: 'name',
                        fieldLabel: i18n.getKey('复制策略'),
                        editable: false,
                        allowBlank: false,
                        listeners: {
                            afterrender: function (comp) {
                                const fieldset = comp.ownerCt,
                                    copyScope = fieldset.getComponent('copyScope'),
                                    value = copyScope.getValue();
                                if (value === 'ALL') {
                                    comp.setFieldStyle('background-color: silver');
                                }
                                comp.setValue('NONE');
                            },
                            change: function (combo, newValue) {
                                const fieldset = combo.ownerCt,
                                    panel = fieldset.ownerCt,
                                    parameters = panel.getComponent('parameters'),
                                    typeGather = {
                                        DYNAMIC_ZIE: function () {
                                            parameters.setVisible(true);
                                            parameters.setDisabled(false);
                                        },
                                        NONE: function () {
                                            parameters.setVisible(false);
                                            parameters.setDisabled(true);
                                        }
                                    }

                                typeGather[newValue]();
                            }
                        }
                    }
                ]
            },
            { //√
                xtype: 'uxfieldset',
                layout: 'vbox',
                padding: '10',
                width: 700,
                itemId: 'productInfo',
                name: 'productInfo',
                title: i18n.getKey('新产品配置'),
                items: [
                    {
                        name: 'name',
                        itemId: 'name',
                        fieldLabel: i18n.getKey('名称'),
                    },
                    {
                        name: 'model',
                        itemId: 'model',
                        fieldLabel: i18n.getKey('型号'),
                    },
                    {
                        name: 'sku',
                        itemId: 'sku',
                        hidden: true,
                        fieldLabel: i18n.getKey('SKU'),
                    },
                ],
                listeners: {
                    afterrender: function (comp) {
                        var items = comp.items.items;
                        if (versionProductAttributeId){
                            items.forEach(item => {
                                item.setValue(1)
                            })
                        }
                    }
                }
            },
            { //√
                xtype: 'uxfieldset',
                layout: 'vbox',
                padding: '10',
                width: 850,
                name: 'parameters',
                itemId: 'parameters',
                title: i18n.getKey('上下文输入<描述属性>'),
                diyGetValue: function () {
                    var result = {},
                        me = this,
                        items = me.items.items;
                    items.forEach(item => {
                        const {name} = item,
                            itemComp = item.getComponent(name);
                        result[name] = itemComp.diyGetSelectValue();
                    })
                    return result;
                },
                items: []
            }
        ];

        me.callParent();
        me.on('afterrender', function (comp) {
            // 如果是属性版本进入的话
            comp.isVersionProductAttribute(versionProductAttributeId);
        })
    }
})