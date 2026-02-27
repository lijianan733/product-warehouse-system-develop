/**
 * @author xiu
 * @date 2024/3/13
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpTemplateManage',
])
Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateLayersConfig', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.create_layers_config',
    layerType: 'layer', //'layer' / 'layerConfig'
    readOnly: false,
    isTest: false,
    topForm: null,
    deleteLayout: function (itemId) {
        const url = adminPath + `api/mockupLayerFillConfigs/${itemId}`,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller');

        controller.deleteQuery(url);
    },
    initComponent: function () {
        const me = this,
            {layerType, templateCode, outputFormat, topForm, isTest, readOnly} = me,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
            id = JSGetQueryString('id'),
            productId = JSGetQueryString('productId'),
            productConfigDesignId = JSGetQueryString('productConfigDesignId'),
            productConfigMockupId = JSGetQueryString('productConfigMockupId'),
            setLayerTypeVisible = (layerType === 'layerConfig'),
            layoutStore = Ext.create('Ext.data.Store', {
                fields: [
                    {
                        name: 'type',
                        type: 'string'
                    },
                    {
                        name: 'code',
                        type: 'string'
                    },
                    {
                        name: '_id',
                        type: 'string'
                    },
                    {
                        name: 'isDelete',
                        type: 'boolean'
                    },
                    {
                        name: 'clazz',
                        type: 'string'
                    },
                    {
                        name: 'imageHeight',
                        type: 'number'
                    },
                    {
                        name: 'imageWidth',
                        type: 'number'
                    },

                    {
                        name: 'mockupGenerateConfigId',
                        type: 'string'
                    },

                    // color
                    {
                        name: 'color',
                        type: 'object'
                    },
                    {
                        name: 'colorDTO',
                        type: 'object'
                    },


                    // mask
                    {
                        name: 'visible',
                        type: 'object'
                    },
                    {
                        name: 'visibleDTO',
                        type: 'object'
                    },

                    // image
                    {
                        name: 'imageSource',
                        type: 'object'
                    },
                    {
                        name: 'imagePipeline',
                        type: 'object'
                    },
                    {
                        name: 'condition',
                        type: 'object'
                    },
                    {
                        name: 'conditionDTO',
                        type: 'object'
                    },
                    {
                        name: 'stages',
                        type: 'array'
                    },

                    {
                        name: 'isEffective',
                        type: 'boolean'
                    },
                    {
                        name: 'expressionError',
                        type: 'string'
                    }
                ],
                pageSize: 25,
                proxy: {
                    type: 'pagingmemory',
                    data: []
                },
                data: []
            })

        me.items = [
            {
                xtype: 'splitbar',
                itemId: 'splitbar',
                width: '100%',
                setLayerTypeBtnHidden: function (setVisible) {
                    const me = this,
                        titleGather = {
                            true: {
                                width: 80,
                                value: '图层配置'
                            },
                            false: {
                                width: 40,
                                value: '图层'
                            }
                        },
                        title = me.getComponent('title'),
                        compGather = [
                            {
                                compName: 'prompt',
                                visible: setVisible
                            },
                            {
                                compName: 'configCls',
                                visible: setVisible && !isTest
                            },
                            {
                                compName: 'acceptCls',
                                visible: setVisible && !isTest
                            },
                            {
                                compName: 'errorInfoCls',
                                visible: setVisible && !isTest
                            },
                            {
                                compName: 'test_acceptCls',
                                visible: isTest
                            },
                            {
                                compName: 'test_errorInfoCls',
                                visible: isTest
                            },
                            {
                                compName: 'testLayouts',
                                visible: false
                            }
                        ],
                        {width, value} = titleGather[setVisible];

                    title.setWidth(width);
                    title.setValue(JSCreateFont('green', true, value, 20));

                    compGather.forEach(item => {
                        var {compName, visible} = item,
                            comp = me.getComponent(compName);

                        comp.setVisible(visible);
                    })
                },
                items: [
                    {
                        xtype: 'displayfield',
                        width: 80,
                        itemId: 'title',
                        value: JSCreateFont('green', true, '图层配置', 20)
                    },
                    {
                        xtype: 'displayfield',
                        width: 100,
                        itemId: 'prompt',
                        fieldLabel: JSCreateFont('#c13127', true, '提示')
                    },
                    {
                        xtype: 'button',
                        text: '配置未完成',
                        itemId: 'configCls',
                        iconCls: 'icon_config',
                        componentCls: "btnOnlyIcon",
                    },
                    {
                        xtype: 'button',
                        itemId: 'acceptCls',
                        text: JSCreateFont('green', true, '配置完成'),
                        iconCls: 'icon_accept',
                        componentCls: "btnOnlyIcon",
                    },
                    {
                        xtype: 'button',
                        itemId: 'test_acceptCls',
                        text: JSCreateFont('green', true, '执行通过'),
                        iconCls: 'icon_accept',
                        componentCls: "btnOnlyIcon",
                    },
                    {
                        xtype: 'button',
                        itemId: 'errorInfoCls',
                        text: JSCreateFont('#c13127', true, '不合法配置'),
                        iconCls: 'icon_errorInfo',
                        componentCls: "btnOnlyIcon",
                    },
                    {
                        xtype: 'button',
                        itemId: 'test_errorInfoCls',
                        text: JSCreateFont('#c13127', true, '执行未通过'),
                        iconCls: 'icon_errorInfo',
                        componentCls: "btnOnlyIcon",
                    },
                    {
                        xtype: 'button',
                        itemId: 'testLayouts',
                        text: '测试',
                        iconCls: 'icon_test',
                        tooltip: '测试Layouts执行条件是否有效',
                        handler: function (btn) {
                            var toolbar = topForm.toolbar,
                                propertyModelIdComp = toolbar.getComponent('propertyModelId'),
                                propertyModelId = propertyModelIdComp?.diyGetValue(),
                                grid = btn.up('create_layers_config').getComponent('grid'),
                                store = grid.getStore(),
                                data = store.proxy.data;

                            controller.creatGetPropertyModelIdWin(id, propertyModelId, data);
                        }
                    },
                    {
                        xtype: 'button',
                        itemId: 'clearError',
                        text: JSCreateFont('', true, '一键清理不合法配置'),
                        iconCls: 'icon_clear',
                        hidden: true,
                        handler: function (comp) {
                            const grid = comp.up('create_layers_config').getComponent('grid'),
                                store = grid.getStore(),
                                data = store.proxy.data,
                                result = [];

                            data.forEach(item => {
                                var {_id, isDelete} = item;
                                if (!isDelete) {
                                    result.push(item);
                                } else {
                                    me.deleteLayout(_id);
                                }
                            })

                            JSSetLoading(true);
                            setTimeout(() => {
                                store.proxy.data = result;
                                store.load();
                                JSSetLoading(false);
                                me.setClearErrorVisible();
                            }, 1000)
                        }
                    },
                ],
                listeners: {
                    afterrender: function (comp) {
                        comp.setLayerTypeBtnHidden(setLayerTypeVisible);
                    }
                }
            },
            {
                xtype: 'grid',
                itemId: 'grid',
                margin: '5 10 5 10',
                store: layoutStore,
                autoScroll: true,
                maxHeight: 400,
                columns: [
                    {
                        xtype: 'rownumberer',
                        width: 45,
                    },
                    {
                        xtype: 'componentcolumn',
                        width: 70,
                        hidden: !setLayerTypeVisible || isTest,
                        dataIndex: 'operator',
                        sortable: false,
                        renderer: function (value, metadata, record, col, row, store, gridView) {
                            var grid = gridView.ownerCt,
                                type = record.get('type'),
                                itemId = record.get('_id'),
                                itemCode = record.get('code'),
                                isDelete = record.get('isDelete'),
                                imageWidth = record.get('imageWidth'),
                                imageHeight = record.get('imageHeight'),
                                typeGather = {
                                    IMAGE: function () {
                                        var imageSource = record.get('imageSource'),
                                            imagePipeline = record.get('imagePipeline'),
                                            result = false;
                                        if (Ext.Object.isEmpty(imageSource) && Ext.Object.isEmpty(imagePipeline)) {
                                            result = true;
                                        }
                                        return result;
                                    }(),
                                    MASK: function () {
                                        var visible = record.get('visible'),
                                            result = false;
                                        if (Ext.Object.isEmpty(visible)) {
                                            result = true;
                                        }
                                        return result;
                                    }(),
                                    COLOR: function () {
                                        var color = record.get('color'),
                                            result = false;
                                        if (Ext.Object.isEmpty(color)) {
                                            result = true;
                                        }
                                        return result;
                                    }(),
                                },
                                isAcceptShow = !isDelete && typeGather[type];

                            return {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                defaults: {
                                    componentCls: "btnOnlyIcon",
                                },
                                items: [
                                    {
                                        xtype: 'button',
                                        itemId: 'icon_edit',
                                        hidden: isDelete,
                                        iconCls: readOnly ? 'icon_check' : 'icon_edit',
                                        handler: function (btn) {
                                            Ext.create('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpTemplateManage', {
                                                width: 900,
                                                index: col,
                                                store: store,
                                                pageType: type, // 'IMAGE' / 'MASK' / 'COLOR',
                                                originalId: id,
                                                productId: productId,
                                                data: record.getData(),
                                                girdItemCode: itemCode,
                                                topForm: topForm,
                                                readOnly: readOnly,
                                                imageWidth: imageWidth,
                                                imageHeight: imageHeight,
                                                productConfigDesignId: productConfigDesignId,
                                                mockupGenerateConfigId: productConfigMockupId,
                                            }).show()
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        itemId: 'icon_remove',
                                        iconCls: 'icon_remove',
                                        tooltip: '删除配置图层',
                                        hidden: !isDelete,
                                        handler: function () {
                                            Ext.Msg.confirm('提示', '是否删除图层配置项', function (selector) {
                                                if (selector === 'yes') {
                                                    me.deleteLayout(itemId);
                                                    grid.store.proxy.data.splice(col, 1);
                                                    grid.store.load();
                                                }
                                            });
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        itemId: 'icon_errorInfo',
                                        iconCls: 'icon_errorInfo',
                                        tooltip: '源模板已删除该图层,请删除该图层配置!',
                                        hidden: !isDelete,
                                    },
                                    {
                                        xtype: 'button',
                                        itemId: 'icon_accept',
                                        iconCls: 'icon_accept',
                                        hidden: isDelete || isAcceptShow,
                                    },
                                    {
                                        xtype: 'button',
                                        itemId: 'icon_config',
                                        iconCls: 'icon_config',
                                        hidden: isDelete || !isAcceptShow,
                                    },
                                ]
                            }
                        }
                    },
                    {
                        xtype: 'componentcolumn',
                        width: 70,
                        hidden: !isTest,
                        dataIndex: 'operator',
                        sortable: false,
                        renderer: function (value, metadata, record, col, row, store, gridView) {
                            var type = record.get('type'),
                                imageWidth = record.get('imageWidth'),
                                imageHeight = record.get('imageHeight'),
                                isEffective = record.get('isEffective'),
                                expressionError = record.get('expressionError'),
                                itemCode = record.get('code');

                            console.log(record)
                            return {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                defaults: {
                                    componentCls: "btnOnlyIcon",
                                },
                                items: [
                                    {
                                        xtype: 'button',
                                        itemId: 'icon_edit',
                                        iconCls: readOnly ? 'icon_check' : 'icon_edit',
                                        handler: function (btn) {
                                            Ext.create('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpTemplateManage', {
                                                width: 900,
                                                index: col,
                                                store: store,
                                                pageType: type, // 'IMAGE' / 'MASK' / 'COLOR',
                                                originalId: id,
                                                productId: productId,
                                                data: record.getData(),
                                                girdItemCode: itemCode,
                                                topForm: topForm,
                                                readOnly: readOnly,
                                                imageWidth: imageWidth,
                                                imageHeight: imageHeight,
                                                productConfigDesignId: productConfigDesignId,
                                                mockupGenerateConfigId: productConfigMockupId,
                                            }).show()
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        itemId: 'icon_errorInfo',
                                        iconCls: 'icon_errorInfo',
                                        tooltip: expressionError,
                                        hidden: isEffective,
                                    },
                                    {
                                        xtype: 'button',
                                        itemId: 'icon_accept',
                                        iconCls: 'icon_accept',
                                        hidden: !isEffective,
                                    },
                                ]
                            }
                        }
                    },
                    {
                        width: 300,
                        dataIndex: 'code',
                        text: i18n.getKey('code'),
                        align: 'center',
                        renderer: function (value, metadata, record) {
                            var type = record.get('type'),
                                result = value;
                            if (type === 'OTHER') {
                                result += JSCreateFont('#c13127', true, ` <无效>`);
                            }
                            return result;
                        }
                    },
                    {
                        width: 300,
                        dataIndex: 'type',
                        align: 'center',
                        text: i18n.getKey('type'),
                    },
                    {
                        flex: 1,
                        dataIndex: 'others',
                        text: i18n.getKey('其他'),
                        renderer: function (value, metadata, record) {
                            var type = record.get('type'),
                                result = '',
                                imageWidth = record.get('imageWidth'),
                                imageHeight = record.get('imageHeight');

                            if (type === 'IMAGE') {
                                result = JSCreateHTMLTable([
                                    {
                                        title: 'imageWidth',
                                        value: imageWidth
                                    },
                                    {
                                        title: 'imageHeight',
                                        value: imageHeight
                                    }
                                ])
                            }
                            return result;
                        }
                    },
                ],
                bbar: {
                    xtype: 'pagingtoolbar',
                    store: layoutStore,
                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                    emptyMsg: i18n.getKey('noData')
                }
            }
        ];
        me.callParent(arguments);
    },
    diySetValue: function (data) {
        var me = this,
            result = data,
            id = JSGetQueryString('id'),
            grid = me.getComponent('grid'),
            typeGather = {
                IMAGE: 'com.qpp.cgp.domain.product.config.mockup.layer.ImageLayerFillConfig',
                MASK: 'com.qpp.cgp.domain.product.config.mockup.layer.MaskLayerFillConfig',
                COLOR: 'com.qpp.cgp.domain.product.config.mockup.layer.ColorLayerFillConfig',
            };

        if (!id) {
            result = [];
            data.forEach(item => {
                const {type} = item;
                item['clazz'] = typeGather[type];
                result.push(item);
            })
        }

        // 不合法配置
        /*result.push({
            "_id": "69844277",
            "clazz": "com.qpp.cgp.domain.product.config.mockup.layer.MaskLayerFillConfig",
            "createdDate": 1712886510956,
            "createdBy": "45812650",
            "modifiedDate": 1712886510992,
            "mockupGenerateConfigId": "69844276",
            "type": "MASK",
            "isDelete": true,
            "code": "mm_msk:Card Front 1 Mask"
        })*/

        grid.store.proxy.data = result;
        grid.store.load();

        me.setClearErrorVisible();
    },
    diyGetValue: function () {
        const me = this,
            grid = me.getComponent('grid');

        return grid.store.proxy.data;
    },

    // 检查图层是否完备
    getLayersStatus: function () {
        const me = this,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
            grid = me.getComponent('grid'),
            data = grid.store.proxy.data;

        return controller.getCheckData(data);
    },
    // 检查是否删除不合法配置
    getIsDeleteLayersStatus: function () {
        const me = this,
            resultArray = [],
            grid = me.getComponent('grid'),
            data = grid.store.proxy.data;

        data?.forEach(item => {
            var itemResult = false,//为true 就是未完备,
                {isDelete} = item;

            if (isDelete) {
                itemResult = true;
            }

            resultArray.push(itemResult);
        })

        return resultArray.every(function (element) {
            return element === false;
        });
    },
    // 设置清除错误按钮是否显示
    setClearErrorVisible: function () {
        const me = this,
            splitbar = me.getComponent('splitbar'),
            clearErrorButton = splitbar.getComponent('clearError'),
            visible = !me.getIsDeleteLayersStatus();

        clearErrorButton.setVisible(visible);
    }
})