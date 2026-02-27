/**
 * @author xiu
 * @date 2023/12/19
 */
Ext.define('CGP.product.view.productcopy.view.SelectProductConfigVersions', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.select_product_config_versions',
    autoScroll: true,
    defaults: {
        margin: '10 25 40 25',
        allowBlank: false,
    },
    layout: 'vbox',
    mergeArrays: function (obj1, obj2) {
        const mergedObj = {...obj1};

        for (const key in obj2) {
            if (obj2.hasOwnProperty(key)) {
                if (!mergedObj.hasOwnProperty(key)) {
                    mergedObj[key] = obj2[key];
                } else {
                    mergedObj[key] = mergedObj[key].concat(obj2[key]);
                }
                mergedObj[key] = Array.from(new Set(mergedObj[key]));
            }
        }

        return mergedObj;
    },
    diyGetValue: function () {
        var me = this,
            result = [],
            newResult = {},
            items = me.items.items;
        items.forEach(item => {
            const {name, hidden} = item,
                value = item.diyGetValue ? item.diyGetValue() : item.getValue();
            result.push(value);
        })

        result.forEach(item => {
            newResult = me.mergeArrays(item, newResult);
        })

        return newResult;
    },
    initComponent: function () {
        var me = this,
            {controller, params} = me,
            {
                productId,
                statusGather,
            } = params;

        me.items = [];

        me.callParent();
        me.on('show', function (comp) {
            const panel = comp.ownerCt,
                {isPreviousStep} = panel,
                copyProduct = panel.getComponent('copyProduct'),
                selectBomVersions = panel.getComponent('selectBomVersions'),
                {params} = selectBomVersions,
                {bomConfigData} = params,
                copyProductValue = copyProduct.diyGetValue(),
                selectBomVersionsValue = selectBomVersions.diyGetValue(),
                {versionedProductAttributeId} = copyProductValue,
                {bomConfigIds} = selectBomVersionsValue,
                itemsGather = ['impositionConfigIds', 'viewConfigIds', 'designConfigIds', 'mappingConfigIds'],
                typeGather = {
                    impositionConfigIds: {
                        partUrl: 'api/productConfigImpositions/bomConfigIds',
                        lastUrl: 'productConfigImpositions',
                    },
                    viewConfigIds: {
                        partUrl: 'api/productConfigViews/bomConfigIds',
                        lastUrl: 'productConfigViews',
                    },
                    designConfigIds: {
                        partUrl: 'api/productConfigDesigns/bomConfigIds',
                        lastUrl: 'productConfigDesigns',
                    },
                    mappingConfigIds: {
                        partUrl: 'api/productConfigMappings/bomConfigIds',
                        lastUrl: 'productConfigMappings',
                    },
                    /* mockupConfigIds: {
                         partUrl: 'api/productConfigMockups/bomConfigIds',
                         lastUrl: 'productConfigMockups',
                     }*/
                },
                bomConfigIdStr = bomConfigIds?.join(',');


            // 获取最新选项
            function getLaterSelected(versionedProductAttributeId, productId, type) {
                const productConfigUrl = adminPath + `api/${type}/versioned/status?versionedAttributeId=${versionedProductAttributeId}&productId=${productId}`,
                    data = controller.getQuery(productConfigUrl);
                return data ? data['id'] : null;
            }


            // 获取bomConfigId
            if (bomConfigIds?.length && !isPreviousStep) {
                comp.removeAll();
                // 渲染外层集合
                bomConfigIds.forEach(itemId => {
                    bomConfigData.forEach(item => {
                        const {configVersion, id, configValue, status} = item,
                            description = configValue ? `(${configValue})` : '',
                            statusText = statusGather[status];

                        if (+id === +itemId) {
                            comp.add({
                                xtype: 'uxfieldset',
                                layout: 'vbox',
                                padding: '10',
                                width: '80%',
                                name: `sourceConfig_${itemId}`,
                                itemId: `sourceConfig_${itemId}`,
                                title: i18n.getKey(`版本${configVersion}<${id}>${description}${statusText} _`),
                                defaults: {
                                    xtype: 'checkboxgroup',
                                    layout: 'hbox',
                                    vertical: true,
                                    allowBlank: false,
                                    allowDecimals: true,
                                    margin: 20,
                                    defaults: {
                                        margin: '0 40 0 20',
                                    },
                                    items: []
                                },
                                diyGetValue: function () {
                                    var me = this,
                                        result = {},
                                        items = me.items.items;
                                    items.forEach(item => {
                                        const value = item.diyGetValue ? item.diyGetValue() : item.getValue(),
                                            {bom} = value,
                                            {name, hidden} = item;

                                        result[name] = [];
                                        if (!hidden) {
                                            if (typeof bom === 'object') {
                                                result[name] = bom;
                                            } else {
                                                result[name].push(bom);
                                            }
                                        }
                                    })
                                    return result;
                                },
                                items: [
                                    {
                                        name: 'impositionConfigIds',
                                        itemId: 'impositionConfigIds',
                                        fieldLabel: i18n.getKey('Imposition配置'),
                                    },
                                    {
                                        name: 'viewConfigIds',
                                        itemId: 'viewConfigIds',
                                        fieldLabel: i18n.getKey('View配置'),
                                    },
                                    {
                                        name: 'designConfigIds',
                                        itemId: 'designConfigIds',
                                        fieldLabel: i18n.getKey('Design配置'),
                                        getLaterMockUpSelected: function (designIds, status) {
                                            const productConfigUrl = adminPath + `api/productConfigMockups/designIds/status?designConfigIds=${designIds}`,
                                                data = controller.getQuery(productConfigUrl);
                                            return data ? data['id'] : null;
                                        },
                                        createMockUpConfig: function (designId, parentComp) {
                                            const _me = this,
                                                designIds = (typeof designId === 'object') ? designId.join(',') : designId,
                                                laterId = _me.getLaterMockUpSelected(designIds),
                                                url = adminPath + 'api/productConfigMockups/designConfigIds' + `?designConfigIds=${designIds}`,
                                                data = controller.getQuery(url);

                                            me.params.mockupConfigIdsData = data; //记录mockup数据

                                            data.forEach(item => {
                                                const {id, status, configValue, configVersion} = item,
                                                    description = configValue ? `(${configValue})` : '',
                                                    statusText = statusGather[status];
                                                parentComp.add({
                                                    boxLabel: `版本${configVersion}<${id}>${description} ${statusText}`,
                                                    name: 'bom',
                                                    inputValue: id
                                                })
                                            })

                                            // 选中最新选项
                                            laterId && parentComp.setValue({
                                                bom: laterId
                                            });

                                            // 如果mockup存在子项时显示
                                            if (!Ext.isEmpty(data)){
                                                parentComp.setVisible(designId);
                                                parentComp.setDisabled(!designId);
                                            }
                                        },
                                        listeners: {
                                            change: function (field, newValue, oldValue, eOpts) {
                                                const {bom} = newValue,
                                                    uxfieldset = field.ownerCt,
                                                    mockupConfigIds = uxfieldset.getComponent('mockupConfigIds');

                                                mockupConfigIds.removeAll();
                                                mockupConfigIds.setVisible(false);
                                                mockupConfigIds.setDisabled(true);

                                                if (bom) {
                                                    field.createMockUpConfig(bom, mockupConfigIds);
                                                }
                                            }
                                        }
                                    },
                                    {
                                        name: 'mappingConfigIds',
                                        itemId: 'mappingConfigIds',
                                        fieldLabel: i18n.getKey('Mapping配置'),
                                    },
                                    {
                                        name: 'mockupConfigIds',
                                        itemId: 'mockupConfigIds',
                                        hidden: true,
                                        fieldLabel: i18n.getKey('MockUp配置'),
                                    },
                                ]
                            });
                            const sourceConfig = comp.getComponent(`sourceConfig_${itemId}`);

                            // 渲染选项列
                            itemsGather.forEach(item => {
                                const checkboxgroupItem = sourceConfig.getComponent(item),
                                    type = typeGather[item],
                                    {partUrl, lastUrl} = type,
                                    url = adminPath + partUrl + `?bomConfigIds=${itemId}`,
                                    fullUrl = adminPath + partUrl + `?bomConfigIds=${bomConfigIdStr}`,
                                    data = controller.getQuery(url),
                                    fullData = controller.getQuery(fullUrl),
                                    laterId = getLaterSelected(versionedProductAttributeId, productId, lastUrl),
                                    dataGather = {
                                        impositionConfigIds: function () {
                                            me.params.impositionConfigData = fullData;
                                        },
                                        viewConfigIds: function () {
                                            me.params.viewConfigData = fullData;
                                        },
                                        designConfigIds: function () {
                                            me.params.designConfigData = fullData;
                                        },
                                        mappingConfigIds: function () {
                                            me.params.mappingConfigData = fullData;
                                        },
                                        /*mockupConfigIds: function () {
                                            me.params.mockupConfigIdsData = fullData;
                                        }*/
                                    }

                                // 将请求数据存入全局变量
                                dataGather[item]();

                                // 初始清空 保证进入渲染前为空
                                checkboxgroupItem.removeAll();

                                checkboxgroupItem.setVisible(true);
                                checkboxgroupItem.setDisabled(false);
                                if (data?.length) {
                                    // 循环渲染多个多选选项
                                    data.forEach(dataItem => {
                                        const {id, status, configValue, configVersion} = dataItem,
                                            description = configValue ? `(${configValue})` : '',
                                            statusText = statusGather[status];

                                        checkboxgroupItem.add({
                                            boxLabel: `版本${configVersion}<${id}>${description} ${statusText}`,
                                            name: 'bom',
                                            inputValue: id
                                        })

                                        // 选中最新选项
                                        laterId && checkboxgroupItem.setValue({
                                            bom: laterId
                                        });
                                    })
                                } else {
                                    checkboxgroupItem.setVisible(false);
                                    checkboxgroupItem.setDisabled(true);
                                }
                            })
                        }
                    })
                });
            }
        })
    }
})