/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productmockupconfig.view.CreateLayersConfig',
    'CGP.product.view.productconfig.productmockupconfig.controller.Controller',
    'CGP.product.view.productconfig.productmockupconfig.model.MockUpConfigModel',
    'CGP.common.conditionv2.view.KeyToConditionGrid',
    'CGP.common.conditionv2.view.ConditionFieldContainer',
])
Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpConfigEdit', {
    extend: 'Ext.ux.ui.EditPage',
    alias: 'widget.createMockUpConfigEdit',
    block: 'product/productconfig',
    gridPage: 'mockupconfig.html',
    initComponent: function () {
        var me = this,
            id = JSGetQueryString('id') || '',
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            productConfigDesignId = JSGetQueryString('productConfigDesignId'),
            productConfigMockupId = JSGetQueryString('productConfigMockupId'),
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
            store = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.MockuptemplateLayersStore'),
            contextData = JSBuildProductContentData(productId, 'args.context', function (item) { //过滤掉Design属性
                var {isSku} = item;
                return isSku;
            }),
            contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contextStore',
                data: contextData
            });

        me.config = {
            block: me.block,
            tbarCfg: {
                disabledButtons: ['create', 'copy'],
                hiddenButtons: ['create', 'copy'],
                btnSave: {
                    handler: function () {
                        const value = me.diyGetValue(),
                            form = me.getComponent('form'),
                            draft = form.getComponent('draft').getValue(),
                            layerFillConfigs = form.getComponent('layerFillConfigs'),
                            isLayersStatus = layerFillConfigs.getLayersStatus(),
                            isDeleteLayersStatus = layerFillConfigs.getIsDeleteLayersStatus(),
                            url = adminPath + 'api/mockupGenerateConfigs/' + id;

                        if (form.isValid()) {
                            if (!isLayersStatus && !draft) {
                                return Ext.Msg.alert('提示', '完备状态,需完备所有图层配置!!!');
                            }
                            if (!isDeleteLayersStatus) {
                                return Ext.Msg.alert('提示', '需删除所有不合法图层配置!!!');
                            }
                            controller.asyncEditQuery(url, value, id, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText),
                                        data = responseText.data;

                                    if (responseText.success) {
                                        Ext.Msg.alert('提示', '保存成功', function () {
                                            if (!id) {
                                                var {_id, templateCode} = data,
                                                    iframeId = 'mockupconfigedit_edit';

                                                var src = path + `partials/product/productconfig/mockupconfigedit.html` +
                                                        `?id=${_id}` +
                                                        `&productId=${productId}` +
                                                        `&attributeVersionId=${attributeVersionId}` +
                                                        `&productConfigDesignId=${productConfigDesignId}` +
                                                        `&iframeId=${iframeId}` +
                                                        `&productConfigMockupId=${productConfigMockupId}`,
                                                    title = i18n.getKey('edit') + i18n.getKey('mockup模板') + `(${templateCode})`;

                                                controller.JSTabPanelOpen(src, title, iframeId)
                                            }
                                        });
                                    } else {
                                        Ext.Msg.alert('提示', data?.message);
                                    }
                                }
                            }, false)
                        }
                    }
                },
                btnReset: {
                    text: i18n.getKey('刷新'),
                    iconCls: 'icon_refresh',
                    handler: function () {
                        location.reload();
                    }
                },
                btnGrid: {
                    itemId: 'testImage',
                    text: i18n.getKey('测试'),
                    tooltip: '测试Image图层预览',
                    iconCls: 'icon_test',
                    handler: function () {
                        var form = me.getComponent('form'),
                            layerFillConfigs = form.getComponent('layerFillConfigs'),
                            isLayersStatus = layerFillConfigs.getLayersStatus(),
                            layerFillConfigsGrid = layerFillConfigs.getComponent('grid'),
                            draft = form.getComponent('draft').getValue(),
                            layerFillConfigsGridData = JSON.parse(JSON.stringify(layerFillConfigsGrid.store.proxy.data)),
                            imageLayer = me.getFilterTypeLayer(layerFillConfigsGridData, 'IMAGE'),
                            templateCode = me.getTemplateCode(),
                            outputFormat = me.getOutputFormat(),
                            toolbar = me.toolbar,
                            propertyModelIdComp = toolbar.getComponent('propertyModelId'),
                            field = propertyModelIdComp.getComponent('field');

                        if (isLayersStatus && !draft) {
                            if (field.isValid()) {
                                const propertyModelId = propertyModelIdComp.diyGetValue();
                                controller.createMockUpImageTestWin({
                                    id,
                                    imageLayer,
                                    templateCode,
                                    outputFormat,
                                    propertyModelId
                                })
                            }
                        } else {
                            Ext.Msg.alert('提示', '模板需处于完备状态下才能测试!!!')
                        }
                    },
                },
                btnHelp:{
                    xtype: 'displayfield',
                    itemId: 'isDeletePrompt',
                    hidden: true,
                    disabled: false,
                    value: JSCreateFont('#c13127', true, '源模板图层存在更新,请重新完备模板图层配置!'),
                },
                btnConfig: {
                    xtype: 'fieldcontainer',
                    layout: 'hbox',
                    name: 'propertyModelId',
                    itemId: 'propertyModelId',
                    disabled: false,
                    width: 300,
                    diyGetValue: function () {
                        const me = this,
                            field = me.getComponent('field');
                        return field.getValue();
                    },
                    items: [
                        {
                            xtype: 'numberfield',
                            allowBlank: false,
                            hideTrigger: true,
                            itemId: 'field',
                            width: 150,
                            height: 20,
                            isFormField: false,
                            emptyText: '请输入propertyModelId',
                        },
                        {
                            xtype: 'button',
                            text: '<font style="text-decoration: none;color:blue">' + i18n.getKey('获取propertyModelId') + '</font>',
                            tooltip: '跳转至验证产品属性配置表单',
                            componentCls: "btnOnlyIcon",
                            handler: function () {
                                const controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                    {productId, priceConfigId, attributeVersionId} = controller;

                                JSOpen({
                                    id: 'CGPPlaceOrderpage',
                                    url: path + "partials/product/VerifyProductAttributeConfigByAttrVersion.html" +
                                        "?productId=" + productId +
                                        '&access_token=' + Ext.util.Cookies.get('token') +
                                        '&attrVersion=' + attributeVersionId,
                                    title: i18n.getKey('验证产品属性配置表单'),
                                    refresh: true
                                })
                            }
                        },
                    ]
                },
            },
            formCfg: {
                model: 'CGP.product.view.productconfig.productmockupconfig.model.MockUpConfigModel',
                remoteCfg: false,
                layout: 'vbox',
                loadForm: Ext.emptyFn, //重写了选然后赋值 不需要默认渲染
                items: [
                    {
                        xtype: 'textfield',
                        name: '_id',
                        itemId: '_id',
                        hidden: true,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'numberfield',
                        name: 'productConfigMockupId',
                        itemId: 'productConfigMockupId',
                        hidden: true,
                        diyGetValue: function () {
                            const me = this;
                            return me.getValue() || productConfigMockupId;
                        },
                        fieldLabel: i18n.getKey('productConfigMockupId'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'clazz',
                        itemId: 'clazz',
                        hidden: true,
                        value: 'com.qpp.cgp.domain.product.config.ProductConfigMockup',
                        fieldLabel: i18n.getKey('clazz'),
                    },
                    {
                        xtype: 'gridcombo',
                        itemId: 'templateCode',
                        name: 'templateCode',
                        multiSelect: false,
                        allowBlank: false,
                        editable: false,
                        fieldLabel: i18n.getKey('模板'),
                        displayField: 'code',
                        valueField: 'code',
                        store: store,
                        readOnly: !!id, //编辑时禁用
                        fieldStyle: !!id ? 'background-color: silver' : '',
                        matchFieldWidth: false,
                        diyGetValue: function () {
                            var me = this,
                                result = null;

                            Object.values(me.getValue()).forEach(item => {
                                result = item['code']
                            })
                            return result
                        },
                        diySetValue: function (data) {
                            var me = this;

                            if (data) {
                                me.setValue(data);
                                // me.setInitialKeyValues('code', [data]);
                            } else {
                                me.setReadOnly(false);
                                me.setFieldStyle('background-color: white');
                                Ext.Msg.alert('提示', '后台未查询到对应的mockup模板!');
                            }
                        },
                        filterCfg: {
                            layout: {
                                type: 'column'
                            },
                            defaults: {
                                margin: '5 0 5 0',
                                isLike: false,
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('code'),
                                    name: 'code',
                                    itemId: 'code',
                                },
                            ]
                        },
                        gridCfg: {
                            store: store,
                            height: 500,
                            autoScroll: true,
                            width: 600,
                            columns: [
                                {
                                    xtype: 'imagecolumn',
                                    dataIndex: 'previewUrl',
                                    width: 250,
                                    text: i18n.getKey('预览图'),
                                    //订单的缩略图特殊位置
                                    buildUrl: function (value, metadata, record) {
                                        return imageServer + controller.extractFileName(value);
                                    },
                                    //订单的缩略图特殊位置
                                    buildPreUrl: function (value, metadata, record) {
                                        return imageServer + controller.extractFileName(value);
                                    },
                                    buildTitle: function (value, metadata, record) {
                                        var imageName = record.get('code');
                                        return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                    },
                                },
                                {
                                    text: i18n.getKey('code'),
                                    flex: 1,
                                    dataIndex: 'code',
                                },
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: store,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                emptyMsg: i18n.getKey('noData')
                            })
                        },
                        listeners: {
                            change: function (comp, newValue) {
                                if (!Ext.isEmpty(newValue)) {
                                    const form = comp.ownerCt,
                                        layersComp = form.getComponent('layerFillConfigs'),
                                        previewUrlComp = form.getComponent('previewUrl'),
                                        data = Object.values(newValue)[0],
                                        {previewUrl, layers} = data

                                    layersComp.diySetValue(layers);
                                    previewUrlComp.diySetValue(previewUrl);
                                }
                            }
                        }
                    },
                    {
                        xtype: 'combo',
                        name: 'outputFormat',
                        itemId: 'outputFormat',
                        editable: false,
                        allowBlank: false,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 'png',
                                    display: 'png'
                                },
                                {
                                    value: 'jpg',
                                    display: 'jpg'
                                }
                            ]
                        }),
                        value: 'jpg',
                        valueField: 'value',
                        displayField: 'display',
                        fieldLabel: i18n.getKey('生成文件格式'),
                    },
                    {
                        xtype: 'combo',
                        name: 'draft',
                        itemId: 'draft',
                        editable: false,
                        allowBlank: false,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: false,
                                    display: i18n.getKey('完备')
                                },
                                {
                                    value: true,
                                    display: i18n.getKey('草稿')
                                }
                            ]
                        }),
                        valueField: 'value',
                        displayField: 'display',
                        value: true,
                        fieldLabel: i18n.getKey('状态'),
                    },
                    {
                        xtype: 'numberfield',
                        name: 'sortOrder',
                        itemId: 'sortOrder',
                        value: 1,
                        allowBlank: false,
                        fieldLabel: i18n.getKey('序号'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'name',
                        itemId: 'name',
                        fieldLabel: i18n.getKey('显示名称'),
                    },
                    {
                        xtype: 'textarea',
                        name: 'remark',
                        itemId: 'remark',
                        fieldLabel: i18n.getKey('备注'),
                    },
                    {
                        xtype: 'key_to_condition_grid',
                        width: 700,
                        name: 'conditionDTO',
                        itemId: 'conditionDTO',
                        fieldLabel: i18n.getKey('执行条件'),
                        allowBlank: true,
                        returnType: 'ExpressionDto',
                        defaultReturnValue: {
                            "clazz": "IfCondition",
                            "statement": {
                                "clazz": "ReturnStructure",
                                "value": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Boolean",
                                    "value": false
                                }
                            },
                            "condition": null
                        },
                        winConfig: {
                            formConfig: {
                                selectType: 'NON',
                                valueType: 'Boolean',
                                outputValueFieldConfig: {
                                    initBaseConfig: {
                                        clazzReadOnly: false,
                                        defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                        defaultValueType: 'Boolean',
                                        valueTypeReadOnly: true,
                                    },
                                },//输出值的组件配置
                            }
                        },
                        contextStore: contextStore,
                        getFilterLackAttribute: function (data) {
                            if (data) {
                                var contextAttribute = contextStore.proxy.data,
                                    result = [],
                                    lackAttribute = [],
                                    contextAttributeIds = contextAttribute.map(item => {
                                        if (item.key) {
                                            return item.key;
                                        }
                                    })

                                data.forEach(item => {
                                    var itemId = item.source.attributeId;
                                    if (contextAttributeIds.includes(+itemId)) {
                                        result.push(item);
                                    } else {
                                        lackAttribute.push(itemId);
                                    }
                                })


                                if (lackAttribute.length) {
                                    Ext.Msg.alert('提示', `执行条件中缺少 ${lackAttribute.length} 条属性! \n该属性在源产品中的id为 ${lackAttribute}`);
                                }

                                return result;
                            }
                        },
                        diySetValue: function (data) {
                            if (data) {
                                var me = this,
                                    dataAttribute = data?.function?.paragraph?.P1?.conditions[0]?.condition?.expressions,
                                    newData = dataAttribute ? me.getFilterLackAttribute(dataAttribute) : data;

                                // 拷贝时会存在缺失属性 所以要过滤出属性
                                if (dataAttribute) {
                                    data.function.paragraph.P1.conditions[0].condition.expressions = newData;
                                }

                                me.rawData = data;
                                try {
                                    if (data && data.function) {
                                        var baseBom = data.function.paragraph['P1'];
                                        me.setBaseBom(baseBom);
                                    }
                                } catch (e) {
                                    console.log(e)
                                }
                            }
                        }
                    },
                    {
                        xtype: 'textfield',
                        name: 'condition',
                        itemId: 'condition',
                        allowBlank: true,
                        hidden: true,
                        diyGetValue: function () {
                            var me = this,
                                formCfg = me.ownerCt,
                                condition = formCfg.getComponent('conditionDTO'),
                                data = condition.diyGetValue();

                            if (data) {
                                var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                    contextStore: Ext.data.StoreManager.get('contextStore')
                                });

                                var controller = conditionController.builderController(data);

                                data = controller.generate();
                            }

                            return data;
                        },
                        diySetValue: function (data) {
                            var me = this;
                            me.originalData = data;
                        },
                        fieldLabel: i18n.getKey('conditionDTO'),
                    },
                    {
                        xtype: 'fieldcontainer',
                        fieldLabel: i18n.getKey('预览图'),
                        name: 'previewUrl',
                        itemId: 'previewUrl',
                        border: 1,
                        hidden: true,
                        extractFileName: function (url) {
                            // 从最后一个斜杠（/）的索引位置开始提取文件名
                            var fileName = url.substring(url.lastIndexOf('/') + 1);
                            return fileName;
                        },
                        diySetValue: function (url) {
                            var me = this,
                                src = imageServer + me.extractFileName(url);

                            me.url = me.extractFileName(url);
                            me.removeAll();
                            me.setVisible(true);

                            me.add({
                                xtype: 'imagecomponent',
                                autoEl: 'div',
                                name: 'previewUrl',
                                itemId: 'previewUrl',
                                width: 280,
                                height: 280,
                                imgCls: 'imgAutoSize',
                                src: src,
                                listeners: {
                                    afterrender: function (view) {
                                        Ext.create('Ext.ux.window.ImageViewer', {
                                            previewUrl: src,
                                            actionItem: view.el.dom.id,
                                            winConfig: {
                                                title: '查看_预览图'
                                            },
                                        })
                                    }
                                }
                            });
                        },
                        diyGetValue: function () {
                            var me = this;

                            return me.url;
                        },
                        items: []
                    },
                    {
                        xtype: 'create_layers_config',
                        name: 'layerFillConfigs',
                        itemId: 'layerFillConfigs',
                        margin: '20 30 20 30',
                        layerType: 'layerConfig',
                        width: '100%',
                        topForm: me
                    },
                ]
            }
        }
        me.callParent();
        me.on('afterrender', function (view) {
            if (id) {
                var url = adminPath + 'api/mockupGenerateConfigs/' + id + `?id=${id}`,
                    data = controller.getQuery(url);

                if (data) {
                    view.diySetValue(data);
                    // 检查模板是否已被修改
                    const form = me.getComponent('form'),
                        toolbar = form.getDockedItems('toolbar[dock="top"]')[0],
                        isDeletePrompt = toolbar.getComponent('isDeletePrompt'),
                        layerFillConfigs = form.getComponent('layerFillConfigs'),
                        isDeleteLayersStatus = layerFillConfigs.getIsDeleteLayersStatus();

                    if (!isDeleteLayersStatus) {
                        isDeletePrompt.setVisible(true);
                    }
                } else {
                    Ext.Msg.alert('提示', '未查询到对应的mockup模板配置!');
                }


            }
        })
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
    getTemplateCode: function () {
        const me = this,
            form = me.getComponent('form'),
            templateCode = form.getComponent('templateCode');
        return templateCode.diyGetValue();
    },
    getOutputFormat: function () {
        const me = this,
            form = me.getComponent('form'),
            outputFormat = form.getComponent('outputFormat');
        return outputFormat.getValue();
    },
    diyGetValue: function () {
        const me = this,
            result = {},
            form = me.getComponent('form'),
            items = form.items.items;
        items.forEach(item => {
            const {name, itemId} = item;
            if (name) {
                result[itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue();
            }
        })
        return result;
    },
    diySetValue: function (data) {
        if (data) {
            const me = this,
                form = me.getComponent('form'),
                code = data['templateCode'],
                templateData = me.searchTemplateCode(code),
                items = form.items.items;

            // 对比原模板数据查漏补缺
            data['previewUrl'] = templateData['previewUrl'];
            data['layerFillConfigs'] = me.compareLayerData(templateData, data);
            data['templateCode'] = templateData;

            items.forEach(item => {
                const {itemId, name} = item;
                if (name) {
                    item.diySetValue ? item.diySetValue(data[itemId]) : item.setValue(data[itemId]);
                }
            })
        }
    },
    // 搜索出对应code的数据
    searchTemplateCode: function (code) {
        const url = mockupPath + 'api/mockupTemplates/' + code,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
            queryData = controller.getQuery(url);

        return queryData;
    },
    //对比图层数据 并对不符合的数据打上标签
    compareLayerData: function (templateData, configData) {
        var me = this,
            commonArray = [], // 公共数据
            signArray = [], // 有差异的数据
            addArray = [],  // 新增的数据
            layers = templateData['layers'] || [],
            layerFillConfigs = configData['layerFillConfigs'] || [],
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
            id = JSGetQueryString('id'),
            typeGather = {
                IMAGE: 'com.qpp.cgp.domain.product.config.mockup.layer.ImageLayerFillConfig',
                MASK: 'com.qpp.cgp.domain.product.config.mockup.layer.MaskLayerFillConfig',
                COLOR: 'com.qpp.cgp.domain.product.config.mockup.layer.ColorLayerFillConfig',
            }

        layerFillConfigs.forEach(configItem => {
            var configCode = configItem.code,
                configType = configItem.type,
                layersItem = null,
                foundInLayers = layers.find((templateItem) => {
                    if (templateItem.code === configCode) {
                        layersItem = templateItem;
                    }
                    return templateItem.code === configCode;
                });

            if (foundInLayers) {
                if (['IMAGE'].includes(configType)) {
                    var {imageHeight, imageWidth} = layersItem;

                    configItem['imageHeight'] = imageHeight;
                    configItem['imageWidth'] = imageWidth;
                }
                commonArray.push(configItem);
            } else {
                signArray.push(configItem);
            }
        });

        layers.forEach(templateItem => {
            const templateCode = templateItem.code,
                foundInConfigs = layerFillConfigs.find(configItem => configItem.code === templateCode);

            if (!foundInConfigs) {
                addArray.push(templateItem);
            }
        });

        // 打上建议删除的标签
        signArray.forEach(item => {
            item['isDelete'] = true;
        })

        addArray.forEach(item => {
            const url = adminPath + `api/mockupLayerFillConfigs`,
                type = item['type'];
            item['clazz'] = typeGather[type];
            item['mockupGenerateConfigId'] = id;
            controller.editQuery(url, item, false, false);
        })

        return Ext.Array.merge(commonArray, signArray, addArray);
    },

    // 获取Image图层校验
    getImageLayerValid: function (data) {
        var validInfo = {
            isValid: true,
            code: ''
        };
        data.forEach(item => {
            const {imageLayerUrl, code} = item;
            if (!imageLayerUrl) {
                return validInfo = {
                    isValid: false,
                    code: code
                };
            }
        })

        const {isValid, code} = validInfo;

        if (!isValid) {
            Ext.Msg.alert('提示', `请输入${code}的图片地址!`);
        }

        return isValid;
    },

    // 过滤出指定类型图层
    getFilterTypeLayer: function (data, type) {
        var me = this,
            result = [];
        data.forEach(item => {
            var itemType = item.type;
            if (itemType === type) {
                item['imageLayerUrl'] = '';
                result.push(item);
            }
        })
        return result;
    },
    // 过滤出完备状态图层
    getFilterCompleteLayer: function (data) {
        var result = [];
        data.forEach(item => {
            const {imagePipeline} = item;

            imagePipeline && result.push(item);
        })
        return result;
    }
})
