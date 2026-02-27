/**
 * @author xiu
 * @date 2024/3/1
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.MergeProfileConfigWin'
])
Ext.define('CGP.product.view.productconfig.productbomconfig.view.MaterialMVTReuse', {
    extend: 'Ext.form.FieldSet',
    alias: 'widget.material_mvt_reuse',
    border: '1 0 0 0 ',
    margin: '20 25 25 25',
    collapsible: true,
    autoScroll: true,
    width: '100%',
    layout: 'vbox',
    legendItemConfig: {
        disabledBtn: {
            hidden: true,
            disabled: true,
            isUsable: true,//初始化时，是否是禁用
        },
        deleteBtn: {
            hidden: false,
            disabled: false,
            iconCls: 'icon_errorInfo',
            componentCls: "btnOnlyIcon",
            tooltip: '',
            handler: function (btn) {

            },
        },
    },
    defaults: {
        allowBlank: false,
        margin: '5 25 5 25',
        width: 1000,
        minHeight: 50,
        autoScroll: true,
    },
    productBomId: null,
    getIdFullData: function (item, bomId) {
        var result = {},
            typeGather = {
                productConfigBomId: {
                    partUrl: `api/productConfigBoms?page=1&start=0&limit=25&filter=[{"name":"id","value":${bomId},"type":"number"}]`,
                },
                productConfigImpositionId: {
                    partUrl: 'api/productConfigImpositions/bomConfigIds' + `?bomConfigIds=${bomId}`,
                },
                productConfigDesignId: {
                    partUrl: 'api/productConfigDesigns/bomConfigIds' + `?bomConfigIds=${bomId}`,
                },
                productConfigMappingId: {
                    partUrl: 'api/productConfigMappings/bomConfigIds' + `?bomConfigIds=${bomId}`,
                },
                productConfigMockupId: {
                    partUrl: 'api/productConfigMappings/bomConfigIds' + `?bomConfigIds=${bomId}`,
                },
            },
            statusGather = {
                1: JSCreateFont('grey', true, '草稿'),
                2: JSCreateFont('#cf4c35', true, '测试'),
                3: JSCreateFont('green', true, '上线'),
            },
            controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            type = typeGather[item],
            {partUrl} = type,
            url = adminPath + partUrl,
            data = controller.getQuery(url)[0];

        if (data) {
            const {configValue, configVersion, status} = data;
            result = {
                configVersion: configVersion,
                description: configValue,
                statusText: statusGather[status]
            }
        }

        return result;
    },
    getLaterSelected: function (productId, bomId, type) {
        const controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            productConfigUrl = adminPath + `api/${type}/versioned/status?productId=${productId}&bomId=${bomId}`,
            data = controller.getQuery(productConfigUrl);
        return data ? data['id'] : null;
    },
    getBomItemData: function (bomId) {
        var controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            bomDataUrl = adminPath + `api/productConfigBoms?page=1&start=0&limit=25&filter=[{"name":"id","value":${bomId},"type":"number"}]`;

        return controller.getQuery(bomDataUrl);
    },
    createCopyInfo: function (productConfigBomId, material) {
        var me = this,
            result = null,
            bomData = me.getBomItemData(productConfigBomId),
            bomConfigData = bomData[0],
            {configVersion, id, configValue, status} = bomConfigData,
            controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            {materialName, materialId, materialPath} = material,
            url = adminPath + 'api/productMaterialCopyRecords?page=1&limit=25' +
                '&filter=[{"name":"targetProductConfigMaterialDTO.productConfigBomId","value":' + productConfigBomId + ',"type":"number"},' +
                '{"name":"materialPathPrefix","value":"' + materialPath + '","type":"string"}]',
            data = controller.getQuery(url)[0];

        if (data) {
            const {operator, createdDate, sourceProductConfigMaterialDTO, targetProductConfigMaterialDTO} = data;

            function createProductConfigSelect(data, type) {
                var items = [],
                    statusGather = {
                        1: JSCreateFont('grey', true, '草稿'),
                        2: JSCreateFont('#cf4c35', true, '测试'),
                        3: JSCreateFont('green', true, '上线'),
                    },
                    typeTextGather = {
                        sourceConfigDTO: {
                            preFixText: '源',
                            typeBomId: data['productConfigBomId']
                        },
                        targetConfigDTO: {
                            preFixText: '目标',
                            typeBomId: data['productConfigBomId']
                        }
                    },
                    {preFixText, typeBomId} = typeTextGather[type],
                    text = JSCreateFont('green', true, preFixText, 15),
                    statusText = statusGather[status],
                    title = `${text} bomConfig:版本${configVersion || ''}<${typeBomId}>(${configValue || ''}) ${statusText} ...`;

                Object.keys(data).forEach(item => {
                    const value = data[item],
                        itemGather = {
                            productConfigBomId: function () {
                                var data = me.getIdFullData(item, typeBomId),
                                    {configVersion, description, statusText} = data;

                                items.push({
                                    name: 'productConfigBomId',
                                    itemId: 'productConfigBomId',
                                    fieldLabel: i18n.getKey('Imposition配置'),
                                    hidden: true,
                                    items: [
                                        {
                                            boxLabel: `版本${configVersion}<${value}>${description || ''} ${statusText}`,
                                            name: 'bom',
                                            inputValue: value
                                        }
                                    ]
                                })
                                title = `${text} bomConfig:版本${configVersion || ''}<${typeBomId}>(${description || ''}) ${statusText || ''} ...`;
                            },
                            productConfigDesignId: function () {
                                var data = me.getIdFullData(item, typeBomId),
                                    {configVersion, description, statusText} = data;

                                items.push({
                                    name: 'productConfigDesignId',
                                    itemId: 'productConfigDesignId',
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
                                            url = adminPath + 'api/productConfigMockups' + '?page=1&start=0&limit=25' +
                                                `&filter=[{"name":"designCompatibilityIds","value":${designId},"type":"number"}]`,
                                            data = controller.getQuery(url);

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
                                        if (!Ext.isEmpty(data)) {
                                            parentComp.setVisible(designId);
                                            parentComp.setDisabled(!designId);
                                        }
                                    },
                                    listeners: {
                                        change: function (field, newValue, oldValue, eOpts) {
                                            const {bom} = newValue,
                                                uxfieldset = field.ownerCt,
                                                productConfigMockupId = uxfieldset.getComponent('productConfigMockupId');

                                            productConfigMockupId.removeAll();
                                            productConfigMockupId.setVisible(false);
                                            productConfigMockupId.setDisabled(true);

                                            if (bom) {
                                                field.createMockUpConfig(bom, productConfigMockupId);
                                            }
                                        }
                                    },
                                    items: [
                                        {
                                            boxLabel: `版本${configVersion}<${value}>${description || ''} ${statusText}`,
                                            name: 'bom',
                                            inputValue: value
                                        }
                                    ]
                                })
                            },
                            productConfigImpositionId: function () {
                                var data = me.getIdFullData(item, typeBomId),
                                    {configVersion, description, statusText} = data;

                                items.push({
                                    name: 'productConfigImpositionId',
                                    itemId: 'productConfigImpositionId',
                                    fieldLabel: i18n.getKey('Imposition配置'),
                                    items: [
                                        {
                                            boxLabel: `版本${configVersion}<${value}>${description || ''} ${statusText}`,
                                            name: 'bom',
                                            inputValue: value
                                        }
                                    ]
                                })
                            },
                            productConfigMappingId: function () {
                                var data = me.getIdFullData(item, typeBomId),
                                    {configVersion, description, statusText} = data;

                                items.push({
                                    name: 'productConfigMappingId',
                                    itemId: 'productConfigMappingId',
                                    fieldLabel: i18n.getKey('Mapping配置'),
                                    items: [
                                        {
                                            boxLabel: `版本${configVersion}<${value}>${description || ''} ${statusText}`,
                                            name: 'bom',
                                            inputValue: value
                                        }
                                    ]
                                })
                            },
                            productConfigMockupId: function () {
                                var data = me.getIdFullData(item, typeBomId),
                                    {configVersion, description, statusText} = data;

                                items.push({
                                    name: 'productConfigMockupId',
                                    itemId: 'productConfigMockupId',
                                    fieldLabel: i18n.getKey('MockUp配置'),
                                    items: [
                                        {
                                            boxLabel: `版本${configVersion}<${value}>${description || ''} ${statusText}`,
                                            name: 'bom',
                                            inputValue: value
                                        }
                                    ]
                                })
                            },
                            materialPath: function () {
                            }
                        }

                    Object.keys(itemGather).includes(item) && itemGather[item]();
                })

                return {
                    xtype: 'uxfieldset',
                    layout: 'vbox',
                    padding: '10',
                    width: '80%',
                    name: type,
                    itemId: type,
                    title: title,
                    legendItemConfig: {
                        disabledBtn: {
                            hidden: true,
                            disabled: true,
                            isUsable: true,//初始化时，是否是禁用
                        },
                        deleteBtn: {
                            hidden: true,
                            disabled: true,
                        },
                    },
                    defaults: {
                        xtype: 'radiogroup',
                        layout: 'hbox',
                        vertical: true,
                        // allowBlank: false,
                        allowDecimals: true,
                        margin: 20,
                        defaults: {
                            margin: '0 40 0 20',
                            checked: true,
                            readOnly: true
                        },
                    },
                    items: items
                }
            }

            result = Ext.create('Ext.window.Window', {
                width: 1000,
                layout: 'fit',
                modal: true,
                constrain: true,
                title: i18n.getKey('拷贝信息'),
                items: [
                    {
                        xtype: 'errorstrickform',
                        itemId: 'form',
                        layout: 'vbox',
                        defaults: {
                            margin: '10 20 10 20',
                        },
                        items: [
                            {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                defaults: {
                                    labelWidth: 40,
                                    margin: '5 10 5 10',
                                },
                                items: [
                                    {
                                        xtype: 'atag_displayfield',
                                        itemId: 'material',
                                        name: 'material',
                                        value: materialName + ' <' + `<a href="#" style="color: #551aa9">${materialId}</a>` + '>',
                                        tooltip: '跳转至_物料',
                                        fieldLabel: i18n.getKey('物料'),
                                        clickHandler: function () {
                                            controller.jumpToMaterial(materialId);
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('查看结构图'),
                                        itemId: 'check_structure_chart',
                                        margin: '0 10 0 10',
                                        handler: function (btn) {
                                            controller.createMaterialImage(materialId);
                                        }
                                    },
                                ]
                            },
                            {
                                xtype: 'displayfield',
                                value: `${operator} 于 ${controller.getEndTime(createdDate)} 执行了拷贝`
                            },
                            createProductConfigSelect(sourceProductConfigMaterialDTO, 'sourceConfigDTO'),
                            createProductConfigSelect(targetProductConfigMaterialDTO, 'targetConfigDTO')
                        ]
                    }
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        text: '关闭',
                        iconCls: 'icon_cancel',
                        handler: function (btn) {
                            const win = btn.ownerCt.ownerCt;
                            win.close()
                        }
                    },
                    cancelBtnCfg: {
                        hidden: true
                    }
                }
            }).show();
        } else {
            Ext.Msg.alert('提示', '该bom未查询到copy信息');
        }
        return result;
    },
    // 拷贝验证方法
    /*checkCopyFun: function (value, callback) {
        var me = this,
            {sourceConfigDTO, targetConfigDTO} = value,
            controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            result = {
                targetConfigDTO: targetConfigDTO,
                sourceConfigDTOs: [
                    sourceConfigDTO
                ]
            },
            url = adminPath + 'api/productMaterialCopy/check/copy'

        controller.asyncEditQuery(url, result, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    console.log(responseText.data)
                    me.createCopyEditAttribute()
                }
            }
        }, false)
    },*/

    // 拷贝验证方法
    checkCopyFun: function (value, callback) {
        var me = this,
            {sourceConfigDTO, targetConfigDTO} = value,
            controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            result = {
                targetConfigDTO: targetConfigDTO,
                sourceConfigDTOs: [
                    sourceConfigDTO
                ]
            }

        controller.createCopyProduct(result, function () {
            me.loadingCopyProductCompItem()
        })
    },
    createCopyProductConfig: function (source, target) {
        const me = this,
            controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            itemsGather = ['productConfigImpositionId', 'productConfigDesignId', 'productConfigMappingId'],
            typeGather = {
                productConfigImpositionId: {
                    partUrl: 'api/productConfigImpositions/bomConfigIds',
                    lastUrl: 'productConfigImpositions',
                },
                productConfigDesignId: {
                    partUrl: 'api/productConfigDesigns/bomConfigIds',
                    lastUrl: 'productConfigDesigns',
                },
                productConfigMappingId: {
                    partUrl: 'api/productConfigMappings/bomConfigIds',
                    lastUrl: 'productConfigMappings',
                },
            },
            win = Ext.create('Ext.window.Window', {
                width: 1000,
                maxHeight: 700,
                layout: 'fit',
                modal: true,
                constrain: true,
                title: i18n.getKey('拷贝产品配置'),
                items: [
                    {
                        xtype: 'errorstrickform',
                        itemId: 'form',
                        layout: 'vbox',
                        defaults: {
                            margin: '10 20 10 20',
                        },
                        diyGetValue: function () {
                            var me = this,
                                result = {},
                                items = me.items.items

                            items.forEach(item => {
                                const {name} = item,
                                    value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                result[name] = value;
                            })
                            return result;
                        },
                        items: [
                            createProductConfigItem(source, 'sourceConfigDTO'),
                            createProductConfigItem(target, 'targetConfigDTO')
                        ]
                    },
                    {
                        xtype: 'errorstrickform',
                        itemId: 'result',
                        layout: 'vbox',
                        defaults: {
                            margin: '10 20 10 20',
                        },
                        diySetValue: function (data) {
                            var me = this,
                                items = me.items.items;
                            items.forEach(item => {
                                const {name} = item;
                                item.diySetValue(data[name]);
                            })
                        },
                        items: [
                            createProductConfigItem(source, 'sourceConfigDTO'),
                            createProductConfigItem(target, 'targetConfigDTO')
                        ]
                    }
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    nextStepBtnCfg: {
                        text: '上一步',
                        hidden: true,
                        itemId: 'previousStep',
                        iconCls: 'icon_previous_step',
                        handler: function (btn) {
                            const bbar = btn.ownerCt,
                                win = bbar.ownerCt,
                                copy = bbar.getComponent('copy'),
                                formComp = win.getComponent('form'),
                                nextStep = bbar.getComponent('nextStep'),
                                value = formComp.diyGetValue(),
                                resultComp = win.getComponent('result'),
                                compGather = [
                                    {
                                        comp: btn,
                                        visible: false
                                    },
                                    {
                                        comp: formComp,
                                        visible: true
                                    },
                                    {
                                        comp: copy,
                                        visible: false
                                    },
                                    {
                                        comp: resultComp,
                                        visible: false
                                    },
                                    {
                                        comp: nextStep,
                                        visible: true
                                    },
                                ];

                            win.setTitle('拷贝产品配置');
                            resultComp.diySetValue(value);
                            compGather.forEach(item => {
                                const {comp, visible} = item;
                                comp.setVisible(visible);
                            });
                        }
                    },
                    saveBtnCfg: {
                        text: '下一步',
                        itemId: 'nextStep',
                        iconCls: 'icon_next_step',
                        handler: function (btn) {
                            const bbar = btn.ownerCt,
                                win = bbar.ownerCt,
                                copy = bbar.getComponent('copy'),
                                previousStep = bbar.getComponent('previousStep'),
                                formComp = win.getComponent('form'),
                                value = formComp.diyGetValue(),
                                resultComp = win.getComponent('result'),
                                compGather = [
                                    {
                                        comp: previousStep,
                                        visible: true
                                    },
                                    {
                                        comp: btn,
                                        visible: false
                                    },
                                    {
                                        comp: formComp,
                                        visible: false
                                    },
                                    {
                                        comp: copy,
                                        visible: true
                                    },
                                    {
                                        comp: resultComp,
                                        visible: true
                                    }
                                ];

                            if (formComp.isValid()) {
                                win.setTitle('确认拷贝(仅查看)');
                                resultComp.setData = value;
                                resultComp.diySetValue(value);
                                compGather.forEach(item => {
                                    const {comp, visible} = item;
                                    comp.setVisible(visible);
                                });
                            }
                        }
                    },
                    cancelBtnCfg: {
                        text: '拷贝',
                        itemId: 'copy',
                        iconCls: 'icon_copy',
                        hidden: true,
                        handler: function (btn) {
                            const win = btn.ownerCt.ownerCt,
                                formComp = win.getComponent('form'),
                                value = formComp.diyGetValue();

                            win.close();
                            me.checkCopyFun(value)
                        },
                    },
                }
            }).show()

        function createProductConfigItem(params, compType) {
            var {productId, bomId, materialPath} = params,
                data = me.getBomItemData(bomId),
                bomConfigData = data[0],
                items = [],
                {configVersion, id, configValue, status} = bomConfigData,
                statusGather = {
                    1: JSCreateFont('grey', true, '草稿'),
                    2: JSCreateFont('#cf4c35', true, '测试'),
                    3: JSCreateFont('green', true, '上线'),
                },
                text = JSCreateFont('green', true, compType === 'sourceConfigDTO' ? '源' : '目标', 15),
                statusText = statusGather[status],
                title = `${text} bomConfig:版本${configVersion}<${id}>(${configValue || ''}) ${statusText} ...`;

            // 渲染选项列
            itemsGather.forEach(item => {
                var type = typeGather[item],
                    title = '',
                    checkBoxGroupItem = [],
                    {partUrl, lastUrl} = type,
                    url = adminPath + partUrl + `?bomConfigIds=${bomId}`,
                    data = controller.getQuery(url),
                    laterId = me.getLaterSelected(productId, bomId, lastUrl),
                    dataGather = {
                        productConfigBomId: function () {
                            title = 'Bom配置';
                            me.productConfigBomData = data;
                        },
                        productConfigImpositionId: function () {
                            title = 'Imposition配置';
                            me.impositionConfigData = data;
                        },
                        productConfigDesignId: function () {
                            title = 'Design配置';
                            me.designConfigData = data;
                        },
                        productConfigMappingId: function () {
                            title = 'Mapping配置';
                            me.mappingConfigData = data;
                        },
                        productConfigMockupId: function () {
                            title = 'MockUp配置';
                            me.mockupConfigData = data;
                        }
                    }

                dataGather[item]();

                if (data?.length) {
                    // 循环渲染多个多选选项
                    data.forEach(dataItem => {
                        const {id, status, configValue, configVersion} = dataItem,
                            description = configValue ? `(${configValue})` : '',
                            statusText = statusGather[status];

                        checkBoxGroupItem.push({
                            boxLabel: `版本${configVersion}<${id}>${description || ''} ${statusText}`,
                            name: 'bom',
                            inputValue: id,
                            checked: +laterId === +id
                        })
                    })
                }

                var fieldItem = {
                    name: item,
                    itemId: item,
                    fieldLabel: i18n.getKey(title),
                    diySetValue: function (data) {
                        var me = this,
                            items = me.items.items;
                        items.forEach(item => {
                            const {inputValue} = item;
                            me.setValue({
                                bom: data
                            })
                            item.setReadOnly(true);
                            item.setVisible(inputValue === data);
                        })
                    },
                    items: checkBoxGroupItem,
                    listeners: {
                        afterrender: function (comp) {
                            var items = comp.items.items,
                                form = comp.ownerCt.ownerCt;

                            // 为空项隐藏
                            comp.setVisible(items.length);
                            comp.setDisabled(!items.length);

                            // 根据源的项是否为空 判断是否显示目标对应的项
                            if (compType === 'targetConfigDTO') {
                                const sourceConfigDTO = form.getComponent('sourceConfigDTO'),
                                    sourceItem = sourceConfigDTO.getComponent(item),
                                    sourceItems = sourceItem.items.items;

                                comp.setVisible(sourceItems.length);
                                comp.setDisabled(!sourceItems.length);
                            }
                        }
                    }
                };

                if (item === 'productConfigDesignId') {
                    fieldItem = Ext.Object.merge(fieldItem, {
                        getLaterMockUpSelected: function (designIds, status) {
                            const productConfigUrl = adminPath + `api/productConfigMockups/designIds/status?designConfigIds=${designIds}`,
                                data = controller.getQuery(productConfigUrl);
                            return data ? data['id'] : null;
                        },
                        createMockUpConfig: function (designId, parentComp) {
                            const _me = this,
                                designIds = (typeof designId === 'object') ? designId.join(',') : designId,
                                laterId = _me.getLaterMockUpSelected(designIds),
                                url = adminPath + 'api/productConfigMockups' + '?page=1&start=0&limit=25' +
                                    `&filter=[{"name":"designCompatibilityIds","value":${designId},"type":"number"}]`,
                                data = controller.getQuery(url);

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
                            if (!Ext.isEmpty(data)) {
                                parentComp.setVisible(designId);
                                parentComp.setDisabled(!designId);
                            }
                        },
                        listeners: {
                            afterrender: function (comp) {
                                var items = comp.items.items,
                                    form = comp.ownerCt.ownerCt;

                                // 为空项隐藏
                                comp.setVisible(items.length);
                                comp.setDisabled(!items.length);

                                // 根据源的项是否为空 判断是否显示目标对应的项
                                if (compType === 'targetConfigDTO') {
                                    const sourceConfigDTO = form.getComponent('sourceConfigDTO'),
                                        sourceItem = sourceConfigDTO.getComponent(item),
                                        sourceItems = sourceItem.items.items;

                                    comp.setVisible(sourceItems.length);
                                    comp.setDisabled(!sourceItems.length);
                                }
                            },
                            change: function (field, newValue, oldValue, eOpts) {
                                const {bom} = newValue,
                                    uxfieldset = field.ownerCt,
                                    oldProductMockUpConfigId = uxfieldset.getComponent('productConfigMockupId');

                                if (oldProductMockUpConfigId) {
                                    uxfieldset.remove(oldProductMockUpConfigId)
                                }

                                // 根据design改变 添加mockup配置
                                uxfieldset.add({
                                    name: 'productConfigMockupId',
                                    itemId: 'productConfigMockupId',
                                    fieldLabel: i18n.getKey('MockUp配置'),
                                    hidden: true,
                                    disabled: true,
                                    diySetValue: function (data) {
                                        var me = this,
                                            items = me.items.items;
                                        items.forEach(item => {
                                            const {inputValue} = item;
                                            me.setValue({
                                                bom: +data
                                            })
                                            item.setReadOnly(true);
                                            item.setVisible(inputValue === +data);
                                        })
                                    },
                                    items: [],
                                    listeners: {
                                        afterrender: function (comp) {
                                            var items = comp.items.items,
                                                {name} = comp,
                                                form = comp.ownerCt.ownerCt;

                                            // 为空项隐藏
                                            comp.setVisible(items.length);
                                            comp.setDisabled(!items.length);

                                            // 根据源的项是否为空 判断是否显示目标对应的项
                                            if (compType === 'targetConfigDTO') {
                                                const sourceConfigDTO = form.getComponent('sourceConfigDTO'),
                                                    sourceItem = sourceConfigDTO.getComponent(item),
                                                    sourceItems = sourceItem.items.items;

                                                comp.setVisible(sourceItems.length);
                                                comp.setDisabled(!sourceItems.length);
                                            }
                                        }
                                    }
                                })

                                const productConfigMockupId = uxfieldset.getComponent('productConfigMockupId');

                                productConfigMockupId.removeAll();
                                productConfigMockupId.setVisible(false);
                                productConfigMockupId.setDisabled(true);

                                // design存在选择时
                                if (bom) {
                                    field.createMockUpConfig(bom, productConfigMockupId);

                                    // 由于渲染顺序问题 需要在这里给productMockUpConfigId赋值
                                    const form = field.ownerCt.ownerCt,
                                        {setData} = form;

                                    if (!Ext.isEmpty(setData)) {
                                        const data = setData[compType];

                                        productConfigMockupId.diySetValue(data['productConfigMockupId']);
                                    }
                                }
                            }
                        }
                    })
                }

                items.push(fieldItem)
            })

            return {
                xtype: 'uxfieldset',
                layout: 'vbox',
                padding: '10',
                width: '100%',
                maxHeight: 500,
                autoScroll: true,
                name: compType,
                itemId: compType,
                title: title,
                legendItemConfig: {
                    disabledBtn: {
                        hidden: true,
                        disabled: true,
                        isUsable: true,//初始化时，是否是禁用
                    },
                    deleteBtn: {
                        hidden: true,
                        disabled: true,
                    },
                },
                defaults: {
                    xtype: 'radiogroup',
                    layout: {
                        type: 'table',
                        columns: 2
                    },
                    vertical: true,
                    allowBlank: false,
                    allowDecimals: true,
                    margin: 20,
                    width: '100%',
                    defaults: {
                        margin: '0 40 0 20',
                    },
                },
                diyGetValue: function () {
                    var me = this,
                        result = {
                            productConfigBomId: bomId
                        },
                        items = me.items.items;

                    items.forEach(item => {
                        const value = item.diyGetValue ? item.diyGetValue() : item.getValue(),
                            {bom} = value,
                            {name, hidden} = item;

                        result[name] = bom;
                    });

                    (compType === 'sourceConfigDTO') && (result['materialPath'] = materialPath)
                    return result;
                },
                diySetValue: function (data) {
                    var me = this,
                        items = me.items.items;
                    items.forEach(item => {
                        const {name} = item;
                        item.diySetValue(data[name]);
                    })
                },
                items: items
            }
        }

        return win;
    },
    createCanCopyProductCompItem: function (data, index) {
        var me = this,
            controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            parentProductId = JSGetQueryString('productId'),
            {productBomId} = me,
            {
                productInfo,
                materialInfo,
                bomConfigInfo,
                copyInfo
            } = data,
            {
                productName,
                productId,
                versionedProductAttributeId
            } = productInfo,
            {
                materialName,
                materialId,
                materialPath
            } = materialInfo,
            {
                bomId,
                description
            } = bomConfigInfo,
            {
                status,
                info
            } = copyInfo,
            result = {
                xtype: 'fieldcontainer',
                layout: 'hbox',
                width: '100%',
                diyGetValue: function () {
                    var me = this,
                        result = {};

                    return result;
                },
                defaults: {
                    labelWidth: 40,
                    margin: '5 8 5 8',
                    width: 230,
                },
                items: [
                    {
                        xtype: 'displayfield',
                        itemId: 'rownumberer',
                        labelWidth: 20,
                        width: 5,
                        value: `${index + 1}.`,
                    },
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'product',
                        name: 'product',
                        value: productName + ' <' + `<a href="#" style="color: #551aa9">${productId} </a>` + ' > ',
                        tooltip: versionedProductAttributeId ? `跳转至_产品属性版本(${versionedProductAttributeId})` : '跳转至_产品',
                        fieldLabel: i18n.getKey('产品'),
                        width: 300,
                        clickHandler: function (btn) {
                            const xy = btn.getXY(),
                                menu = Ext.create('Ext.menu.Menu', {
                                items: [
                                    {
                                        text: '跳转至产品',
                                        hidden: !productId,
                                        handler: function () {
                                            controller.jumpToProduct(productId, null);
                                        }
                                    },
                                    {
                                        text: '跳转至产品属性版本',
                                        hidden: !versionedProductAttributeId,
                                        handler: function () {
                                            controller.jumpToProduct(productId, versionedProductAttributeId);
                                        }
                                    },
                                ]
                            });

                            xy[0] += 240;
                            xy[1] += 20;
                            // 显示右键菜单
                            menu.showAt(xy);
                        }
                    },
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'material',
                        name: 'material',
                        value: materialName + ' <' + `<a href="#" style="color: #551aa9">${materialId}</a>` + '>',
                        tooltip: '跳转至_物料',
                        margin: '5 10 5 20',
                        fieldLabel: i18n.getKey('物料'),
                        clickHandler: function () {
                            controller.jumpToMaterial(materialId);
                        }
                    },
                    {
                        xtype: 'displayfield',
                        itemId: 'bomConfig',
                        name: 'bomConfig',
                        value: description,
                        hidden: Ext.isEmpty(description),
                        labelWidth: 70,
                        fieldLabel: i18n.getKey('bomConfig'),
                    },
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'materialPath',
                        name: 'materialPath',
                        value: materialPath,
                        hidden: Ext.isEmpty(materialPath),
                        fieldLabel: i18n.getKey('物料路径'),
                        tooltip: materialPath,
                        labelWidth: 70,
                        width: 300,
                        renderer: function (value) {
                            var result = value;
                            if (value?.length > 30) {
                                result = value.substring(0, 28) + '  ...';
                            }
                            return result;
                        }
                    },
                    {
                        xtype: 'button',
                        itemId: 'copyPrice',
                        name: 'copyPrice',
                        width: 80,
                        margin: '5 20 0 0',
                        text: i18n.getKey('操作'),
                        hidden: !status,
                        menu: [
                            {
                                text: i18n.getKey('产品成本策略'),
                                handler: function () {
                                    var {
                                            enable,
                                            productPriceConfigId
                                        } = controller.getCostStrategy(productBomId, bomId, materialPath),
                                        attributeVersionParamId = attributeVersionId ? `&attributeVersionId=${attributeVersionId}` : ''

                                    if (productPriceConfigId) {
                                        JSOpen({
                                            id: 'productCostingStrategy',
                                            url: path + "partials/pricingstrategy/main.html" +
                                                "?productId=" + parentProductId +
                                                '&parentProductId=' + parentProductId +
                                                '&clazz=com.qpp.cgp.domain.pricing.cost.ProductCostingConfig' +
                                                '&enable=' + enable + //判断策略是否启用
                                                '&materialPath=' + materialPath + //物料路径
                                                '&sourceBomId=' + bomId + //源bom
                                                '&targetBomId=' + productBomId + //目标bom
                                                '&productCostingConfigId=' + productPriceConfigId +
                                                '&isCopyStrategy=true' + //判断是否从拷贝策略中进入
                                                attributeVersionParamId,
                                            title: i18n.getKey('product') + '(' + productId + ')' + i18n.getKey('costingStrategy') + i18n.getKey('config'),
                                            refresh: true
                                        })
                                    } else {
                                        Ext.Msg.alert('prompt', `该产品不存在成本策略, 请拷贝成本策略!`)
                                    }
                                },
                                listeners: {
                                    afterrender: function (comp) {
                                        var {
                                            enable,
                                            productPriceConfigId
                                        } = controller.getCostStrategy(productBomId, bomId, materialPath);
                                        comp.setVisible(!!productPriceConfigId);
                                    }
                                }
                            },
                            {
                                text: i18n.getKey('产品计价策略'),
                                handler: function () {
                                    var {
                                            type,
                                            enable,
                                            newProductPriceConfigs
                                        } = controller.getPriceStrategy(productBomId, bomId, materialPath),
                                        typeGather = {
                                            V1: function () {
                                                const priceConfigId = newProductPriceConfigs.priceConfigStrategy._id,
                                                    attributeVersionParamId = attributeVersionId ? `&attributeVersionId=${attributeVersionId}` : ''

                                                JSOpen({
                                                    id: 'productCostingStrategy',
                                                    url: path + "partials/pricingstrategy/main.html" +
                                                        "?productId=" + parentProductId +
                                                        '&parentProductId=' + parentProductId +
                                                        '&clazz=com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig' +
                                                        '&enable=' + enable + //判断策略是否启用
                                                        '&materialPath=' + materialPath + //物料路径
                                                        '&sourceBomId=' + bomId + //源bom
                                                        '&targetBomId=' + productBomId + //目标bom
                                                        '&productCostingConfigId=' + priceConfigId +
                                                        '&isCopyStrategy=true' + //判断是否从拷贝策略中进入
                                                        attributeVersionParamId,
                                                    title: i18n.getKey('product') + '(' + productId + ')' + i18n.getKey('pricingStrategy') + i18n.getKey('config'),
                                                    refresh: true
                                                })
                                            },
                                            V2: function () {
                                                const priceConfigId = newProductPriceConfigs.priceConfigStrategy._id,
                                                    attributeVersionParamId = attributeVersionId ? `&attributeVersionId=${attributeVersionId}` : ''

                                                JSOpen({
                                                    id: 'productCostingStrategy',
                                                    url: path + "partials/productpartprice/main.html" +
                                                        "?productId=" + parentProductId +
                                                        '&parentProductId=' + parentProductId +
                                                        "&priceConfigId=" + priceConfigId +
                                                        '&clazz=com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig' +
                                                        '&enable=' + enable + //判断策略是否启用
                                                        '&materialPath=' + materialPath + //物料路径
                                                        '&sourceBomId=' + bomId + //源bom
                                                        '&targetBomId=' + productBomId + //目标bom
                                                        '&isCopyStrategy=true' + //判断是否从拷贝策略中进入
                                                        attributeVersionParamId,
                                                    title: i18n.getKey('产品part计价配置'),
                                                    refresh: true
                                                })
                                            },
                                            false: function () {
                                                Ext.Msg.alert('prompt', `该产品不存在计价策略, 请拷贝计价策略!`)
                                            }
                                        }

                                    typeGather[type]();
                                },
                                listeners: {
                                    afterrender: function (comp) {
                                        var {
                                            enable,
                                            newProductPriceConfigs
                                        } = controller.getPriceStrategy(productBomId, bomId, materialPath);

                                        comp.setVisible(!!newProductPriceConfigs);
                                    }
                                }
                            },
                            {
                                text: i18n.getKey('产品计重策略'),
                                hidden: true,
                                handler: function () {
                                    var {
                                            type,
                                            enable,
                                            priceConfigId,
                                        } = controller.getWeightStrategy(productBomId, bomId, materialPath),
                                        typeGather = {
                                            V1: function () {
                                                var attributeVersionParamId = attributeVersionId ? `&attributeVersionId=${attributeVersionId}` : ''

                                                JSOpen({
                                                    id: 'productCostingStrategy',
                                                    url: path + "partials/product/productweightconfig/main.html" +
                                                        "?productId=" + parentProductId +
                                                        '&productType=category' +
                                                        '&parentProductId=' + parentProductId +
                                                        '&enable=' + enable + //判断策略是否启用
                                                        '&materialPath=' + materialPath + //物料路径
                                                        '&sourceBomId=' + bomId + //源bom
                                                        '&targetBomId=' + productBomId + //目标bom
                                                        '&productCostingConfigId=' + priceConfigId +
                                                        '&isCopyStrategy=true' + //判断是否从拷贝策略中进入
                                                        attributeVersionParamId,
                                                    title: i18n.getKey('产品计重配置') + '(' + productId + ')',
                                                    refresh: true
                                                })
                                            },
                                            V2: function () {
                                                var attributeVersionParamId = attributeVersionId ? `&attributeVersionId=${attributeVersionId}` : ''

                                                JSOpen({
                                                    id: 'productCostingStrategy',
                                                    url: path + "partials/productpartweight/main.html" +
                                                        "?productId=" + parentProductId +
                                                        '&parentProductId=' + parentProductId +
                                                        "&priceConfigId=" + priceConfigId +
                                                        '&enable=' + enable + //判断策略是否启用
                                                        '&materialPath=' + materialPath + //物料路径
                                                        '&sourceBomId=' + bomId + //源bom
                                                        '&targetBomId=' + productBomId + //目标bom
                                                        '&isCopyStrategy=true' + //判断是否从拷贝策略中进入
                                                        attributeVersionParamId,
                                                    title: i18n.getKey('产品part计重配置'),
                                                    refresh: true
                                                })
                                            },
                                            false: function () {
                                                Ext.Msg.alert('prompt', `该产品不存在计价策略, 请拷贝计价策略!`)
                                            }
                                        }

                                        console.log(type);
                                    typeGather[type]();
                                },
                                listeners: {
                                    afterrender: function (comp) {
                                        var {
                                            priceConfigId
                                        } = controller.getWeightStrategy(productBomId, bomId, materialPath);

                                        comp.setVisible(!!priceConfigId);
                                    }
                                }
                            },
                            {
                                text: i18n.getKey('合并导航配置'),
                                tooltip: '如果该Bom的关联物料下，有产品物料类型节点，' +
                                    '<br>则可以合并产品物料上的导航配置到该Bom配置的指定导航配置中',
                                handler: function () {
                                    var win = Ext.create('CGP.product.view.productconfig.productbomconfig.view.MergeNavigateConfig.MergeNavigateConfigWin', {
                                        targetBomId: productBomId,
                                        targetProductId: JSGetQueryString('productId'),
                                        sourceBomId: bomId,
                                        sourceProductId: productId,
                                        materialPath: materialPath
                                    })
                                    win.show();
                                }
                            },
                            {
                                text: i18n.getKey('拷贝产品配置策略'),
                                handler: function () {
                                    const setData = null,
                                        params = {
                                            productId: parentProductId,
                                            materialPath: materialPath
                                        };

                                    controller.createExecuteCondition(params, setData, function (value, win) {
                                        controller.copyPriceStrategy(productBomId, bomId, value);
                                        me.loadingCopyProductCompItem()
                                        win.close();
                                    })
                                }
                            }
                        ],
                    },
                    {
                        xtype: 'button',
                        itemId: 'copy',
                        name: 'copy',
                        disabled: status,
                        hidden: status,
                        width: 80,
                        margin: '5 20 0 0',
                        text: i18n.getKey('拷贝'),
                        handler: function () {
                            const source = {
                                    productId: productId,
                                    bomId: bomId,
                                    materialPath: materialPath
                                },
                                target = {
                                    productId: +JSGetQueryString('productId'),
                                    bomId: productBomId
                                };

                            me.createCopyProductConfig(source, target);
                        },
                        /*handler: function () {
                            var controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
                                result = {
                                    "targetConfigDTO": {
                                        "productConfigBomId": "123620965",
                                        "productConfigImpositionId": 123620966,
                                        "productConfigDesignId": 123620968,
                                        "productConfigMappingId": 123620970,
                                        "productConfigMockupId": 123620972
                                    },
                                    "sourceConfigDTOs": [
                                        {
                                            "productConfigBomId": 69726203,
                                            "productConfigImpositionId": 69923972,
                                            "productConfigDesignId": 69762666,
                                            "productConfigMappingId": 69923976,
                                            "productConfigMockupId": 69923979,
                                            "materialPath": "8894210,8894859,1917262"
                                        }
                                    ]
                                };

                            controller.createCopyProduct(result)
                        }*/
                    },
                    {
                        xtype: 'displayfield',
                        itemId: 'status',
                        name: 'status',
                        value: status,
                        width: 80,
                        labelWidth: 70,
                        renderer: function (value) {
                            const valueGather = {
                                    true: {
                                        text: '已拷贝',
                                        color: 'green'
                                    },
                                    false: {
                                        text: '未拷贝',
                                        color: 'orange'
                                    },
                                },
                                showText = valueGather[value],
                                {text, color} = showText;

                            return JSCreateFont(color, true, text);
                        }
                    },
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'copyInfo',
                        name: 'copyInfo',
                        tooltip: '查看_拷贝信息',
                        value: `<a href="#" style="color: #551aa9">拷贝信息</a>`,
                        hidden: !status,
                        width: 80,
                        clickHandler: function () {
                            /*const materialPath = '22235046,23072656,22235324,23070619,23070530,68665751',
                                productBomId = '';*/
                            const material = {
                                materialName,
                                materialId,
                                materialPath
                            };
                            return me.createCopyInfo(productBomId, material);
                        }
                    },
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'loading',
                        name: 'loading',
                        hidden: status !== 'WAITING',
                        iconCls: 'icon_errorInfo',
                        width: 80,
                    }
                ]
            }

        me.add(result);
    },
    loadingCopyProductCompItem: function () {
        var me = this,
            {productBomId} = me; //69106377

        JSSetLoading(true);
        var controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            url = adminPath + 'api/productConfigBoms/' + productBomId + '/bomInfos',
            data = controller.getQuery(url),
            newData = controller.convertDataFormat(data)

        // 先清空所有子项
        me.removeAll();

        setTimeout(() => {
            // 再添加子项
            newData.forEach((item, index) => {
                me.createCanCopyProductCompItem(item, index);
            })
            JSSetLoading(false);
        }, 1000)
    },
    initComponent: function () {
        var me = this;
        me.callParent(arguments);
        me.on('afterrender', (comp) => {
            me.loadingCopyProductCompItem();
        })
    }
})