/**
 * @author xiu
 * @date 2023/12/19
 */
Ext.define('CGP.product.view.productcopy.view.ResultPage', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.result_page',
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
            readOnly: true,
            fieldStyle: 'background-color: silver',
        },
    },
    layout: 'vbox',
    isBomCopy: false,
    diyGetValue: function () {
        var me = this;
        return me.queryData;
    },
    diySetValue: function (data) {
        var me = this,
            items = me.items.items,
            isBomCopy = me.isBomCopy;

        // 保存数据
        me.queryData = data;
        items.forEach(item => {
            const {name} = item,
                compGather = {
                    productInfo: data[name],
                    parameters: data[name],
                    grouping: data
                }
            if (isBomCopy ) {
                if (name === 'grouping'){
                    item.diyBomSetValue(compGather[name]);
                }else {
                    item.setVisible(false);
                }
            }else{
                item.diySetValue(compGather[name]);
            }
        })
    },
    initComponent: function () {
        var me = this,
            {controller, params} = me,
            {
                statusGather,
                versionProductAttributeId
            } = params;

        me.items = [
            {
                xtype: 'uxfieldset',
                layout: 'vbox',
                padding: '10',
                width: 700,
                name: 'productInfo',
                itemId: 'productInfo',
                title: i18n.getKey('产品信息' + '(仅查看)'),
                diySetValue: function (data) {
                    var me = this,
                        items = me.items.items;
                    data && items.forEach(item => {
                        const {name} = item;
                        if (name === 'sku') {
                            item.setVisible(data['sku']);
                        }
                        item.setValue(data[name]);
                    })
                },
                items: [
                    {
                        xtype: 'textfield',
                        name: 'name',
                        itemId: 'name',
                        fieldLabel: i18n.getKey('name'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'model',
                        itemId: 'model',
                        fieldLabel: i18n.getKey('model'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'sku',
                        itemId: 'sku',
                        hidden: true,
                        fieldLabel: i18n.getKey('sku'),
                    }
                ]
            },
            {
                xtype: 'uxfieldset',
                layout: 'vbox',
                padding: '10',
                width: 850,
                maxHeight: 500,
                autoScroll: true,
                name: 'parameters',
                itemId: 'parameters',
                title: i18n.getKey('产品描述属性' + '(仅查看)'),
                diySetValue: function (data) {
                    var me = this,
                        items = me.items.items;

                    if (data) {
                        me.setVisible(true);
                        items.forEach(item => {
                            const {name} = item,
                                itemComp = item.getComponent(name),
                                attributeValue = itemComp.getComponent('attributeValue');

                            itemComp.diySetSelectValue(data[name]);
                            attributeValue.items.items.forEach(attributeValueItem => {
                                attributeValueItem.setReadOnly(true);
                                attributeValueItem.setFieldStyle('background-color: silver');
                            })
                        })
                    } else {
                        me.setVisible(false);
                    }
                },
                items: []
            },
            {
                xtype: 'uxfieldset',
                layout: 'vbox',
                padding: '10',
                name: 'grouping',
                itemId: 'grouping',
                queryData: null,
                width: '80%',
                autoScroll: true,
                defaults: {
                    xtype: 'checkboxgroup',
                    layout: 'hbox',
                    vertical: true,
                    allowBlank: true,
                    allowDecimals: true,
                    readOnly: true,
                    margin: 20,
                    defaults: {
                        margin: '0 40 0 20',
                    },
                    items: []
                },
                diySetValue: function (data) {
                    var me = this,
                        panel = me.ownerCt.ownerCt,
                        items = me.items.items,
                        selectBomVersions = panel.getComponent('selectBomVersions'),
                        selectProductConfigVersions = panel.getComponent('selectProductConfigVersions'),
                        selectBomVersionsParams = selectBomVersions?.params,
                        selectProductConfigVersionsParams = selectProductConfigVersions?.params,
                        {
                            bomConfigData,
                        } = selectBomVersionsParams,
                        {
                            viewConfigData,
                            designConfigData,
                            mappingConfigData,
                            impositionConfigData,
                            mockupConfigIdsData
                        } = selectProductConfigVersionsParams,
                        dataGather = [
                            'bomConfigIds',
                            'designConfigIds',
                            'impositionConfigIds',
                            'mappingConfigIds',
                            'viewConfigIds',
                            'mockupConfigIds',
                        ],
                        itemGather = {
                            bomConfigIds: {
                                title: 'Bom配置',
                                queryData: bomConfigData
                            },
                            designConfigIds: {
                                title: 'Design配置',
                                queryData: designConfigData
                            },
                            impositionConfigIds: {
                                title: 'Imposition配置',
                                queryData: impositionConfigData
                            },
                            mappingConfigIds: {
                                title: 'Mapping配置',
                                queryData: mappingConfigData
                            },
                            viewConfigIds: {
                                title: 'View配置',
                                queryData: viewConfigData
                            },
                            mockupConfigIds: {
                                title: 'MockUp配置',
                                queryData: mockupConfigIdsData
                            },
                        }

                    // 清空渲染
                    me.removeAll();

                    // 渲染
                    dataGather.forEach(item => {
                        const dataItem = data[item],
                            {title, queryData} = itemGather[item];

                        if (dataItem?.length && queryData?.length) {
                            // 渲染选项组
                            me.add({
                                name: item,
                                itemId: item,
                                disable: true,
                                fieldLabel: i18n.getKey(title),
                            })

                            const checkboxgroup = me.getComponent(item);

                            // 渲染其中选项
                            dataItem?.forEach(item => {
                                queryData?.forEach(queryDataItem => {
                                    const {id, status, configValue, configVersion} = queryDataItem,
                                        description = configValue ? `(${configValue})` : '',
                                        statusText = statusGather[status];
                                    if (id === item) {
                                        checkboxgroup.add(
                                            {
                                                boxLabel: `版本${configVersion}<${id}>${description} ${statusText}`,
                                                name: 'bom',
                                                width: 450,
                                                inputValue: id,
                                                checked: true,
                                                readOnly: true
                                            }
                                        )
                                    }
                                })
                            })
                        }
                    })

                    // 为空隐藏
                    me.setVisible(items.length);
                },
                diyBomSetValue: function (data) {
                    var me = this,
                        panel = me.ownerCt.ownerCt,
                        items = me.items.items,
                        selectProductConfigVersions = panel.getComponent('BomConfigSelectProductConfigVersions'),
                        selectProductConfigVersionsParams = selectProductConfigVersions?.params,
                        {
                            bomConfigData,
                            viewConfigData,
                            designConfigData,
                            mappingConfigData,
                            impositionConfigData,
                            productConfigMockups
                        } = selectProductConfigVersionsParams,
                        dataGather = [
                            'bomConfigIds',
                            'designConfigIds',
                            'impositionConfigIds',
                            'mappingConfigIds',
                            'viewConfigIds',
                            'mockupConfigIds',
                        ],
                        itemGather = {
                            bomConfigIds: {
                                title: 'Bom配置',
                                queryData: bomConfigData
                            },
                            designConfigIds: {
                                title: 'Design配置',
                                queryData: designConfigData
                            },
                            impositionConfigIds: {
                                title: 'Imposition配置',
                                queryData: impositionConfigData
                            },
                            mappingConfigIds: {
                                title: 'Mapping配置',
                                queryData: mappingConfigData
                            },
                            viewConfigIds: {
                                title: 'View配置',
                                queryData: viewConfigData
                            },
                            mockupConfigIds: {
                                title: 'MockUp配置',
                                queryData: productConfigMockups
                            },
                        }

                    // 清空渲染
                    me.removeAll();

                    // 渲染
                    dataGather.forEach(item => {
                        const dataItem = data[item],
                            {title, queryData} = itemGather[item];


                        if (dataItem.length && queryData.length) {
                            // 渲染选项组
                            me.add({
                                name: item,
                                itemId: item,
                                disable: true,
                                fieldLabel: i18n.getKey(title),
                            })

                            const checkboxgroup = me.getComponent(item);

                            // 渲染其中选项
                            dataItem?.forEach(item => {
                                queryData?.forEach(queryDataItem => {
                                    const {id, status, configValue, configVersion} = queryDataItem,
                                        description = configValue ? `(${configValue})` : '',
                                        statusText = statusGather[status];
                                    if (id === item) {
                                        checkboxgroup.add(
                                            {
                                                boxLabel: `版本${configVersion}<${id}>${description} ${statusText}`,
                                                name: 'bom',
                                                width: 450,
                                                inputValue: id,
                                                checked: true,
                                                readOnly: true
                                            }
                                        )
                                    }
                                })
                            })
                        }
                    })

                    // 为空隐藏
                    me.setVisible(items.length);
                },
                title: i18n.getKey('分组框' + '(仅查看)'),
                items: []
            }
        ];

        me.callParent();
        me.on('afterrender', function (comp) {
            if (versionProductAttributeId) {
                const productInfo = comp.getComponent('productInfo'),
                    parameters = comp.getComponent('parameters');
                productInfo.setVisible(false);
                parameters.setVisible(false);
            }
        })
    }
})