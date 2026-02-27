/**
 * Created by nan on 2017/12/12.多用途pc
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.view.DefinitionTextSet',
    'CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.model.ImageIntegrationConfigsModel',
    'CGP.attribute.store.LocalAttributeOption',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.LocationMVTGridCombo'
]);
Ext.onReady(function () {
    var recordId = JSGetQueryString('recordId');
    var editOrNew = JSGetQueryString('editOrNew');
    var productBomConfigId = JSGetQueryString('productBomConfigId');
    var productConfigDesignId = parseInt(JSGetQueryString('productConfigDesignId'));
    var controller = Ext.create('CGP.product.view.productconfig.controller.Controller');
    var productMaterialViewTypeStore = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.store.MaterialViewType', {
        params: {
            filter: '[{"name":"productConfigDesignId","value":' + productConfigDesignId + ',"type":"number"}]'
        }
    });
    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
    var isNormalSku = builderConfigTab.isNormalSku;
    var isReadOnly = isNormalSku && (!Ext.isEmpty(recordId));
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var store = '';
    //获取三种mvt,全部数据
    var allMVTData = [];
    var url = adminPath + `api/materialMvts/productConfigDesign/${productConfigDesignId}/getAllMvt`;
    JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
        if (success) {
            var responseText = Ext.JSON.decode(response.responseText);
            if (responseText.success) {
                allMVTData = responseText.data;
            }
        }
    });
    var exampleStr = {
        "lineItems": [
            {
                "qty": 1005,
                "comment": "test",
                "customsUnitPrice": 33.3,
                "imageProject": {
                    "productId": 28940250,
                    "comparisonThumbnail": "https://sz-nginx-test1.qppdev.com/file/file/579da05c0671d194ee6fe6901d397a60.jpg",
                    "designs": [
                        {
                            "side": "CardFront",
                            "materialPath": "22237934,22275930,22237935",
                            "pageContentDesigns": [
                                {
                                    "pageContentIndex": 0,
                                    "effect": "CMYK",
                                    "image": "https://dev-sz-qpson-nginx.qppdev.com/file/file/341efac438551375fa94eb7b8474d406.png"
                                }
                            ]
                        },
                        {
                            "side": "TuckBoxOutside_17.5mm",
                            "materialPath": "22237934,22275936,22238480,22276009,22276008",
                            "pageContentDesigns": [
                                {
                                    "pageContentIndex": 0,
                                    "effect": "Preview",
                                    "image": "http://192.168.13.33/file/g1/file/84ec9f2d04a3987205bad508701f3f2e.jpg"
                                }
                            ]
                        }
                    ]
                },
            }
        ]
    };
    var form = Ext.create('Ext.form.Panel', {
        layout: {
            type: 'table',
            columns: 2
        },
        defaults: {
            margin: 5,
            width: 375,
            labelWidth: 100,
            allowBlank: false,
            labelAlign: 'right',
        },
        tbar: [
            {
                xtype: 'button',
                text: i18n.getKey('save'),
                iconCls: 'icon_save',
                handler: function () {
                    if (form.isValid()) {
                        controller.saveImageIntegrationConfigs(form, recordId);
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('return'),
                iconCls: 'icon_grid',
                handler: function () {
                    var tabpanel = window.parent.Ext.getCmp('builderConfigTab');
                    var manageImageIntegrationConfigsPage = tabpanel.getComponent('manageImageIntegrationConfigs');
                    tabpanel.setActiveTab(manageImageIntegrationConfigsPage);
                }
            }
        ],
        items: [
            {
                xtype: 'numberfield',
                fieldLabel: 'id',
                editable: false,
                hidden: true,
                fieldStyle: 'background-color: silver',
                disabled: (editOrNew == 'modify' ? false : true),
                hideTrigger: true,
                name: '_id',
                itemId: '_id'
            },
            {
                xtype: 'numberfield',
                hideTrigger: true,
                editable: false,
                fieldStyle: 'background-color: silver',
                fieldLabel: i18n.getKey('productConfigDesignId'),
                name: 'productConfigDesignId',
                itemId: 'productConfigDesignId',
                value: productConfigDesignId
            },
            {
                xtype: 'location_mvt_gridcombo',
                fieldLabel: i18n.getKey('PMVT/MMVT'),
                name: 'mvtInfo',
                itemId: 'mvtInfo',
                readOnly: isReadOnly,
                allMVTData: allMVTData,
                fieldStyle: isReadOnly ? 'background-color: silver' : null,
                displayField: 'code',
                valueField: '_id',//'productMaterialViewTypeId',
                matchFieldWidth: false,
                enableClazz: [
                    'com.qpp.cgp.domain.bom.ProductMaterialViewType',
                    'com.qpp.cgp.domain.bom.MaterialMvt'
                ],
                isEdit: 0,
                getPCSDataList: function (pmvtId) {
                    var result = [],
                        pcspreprocessController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.controller.Controller'),
                        {layers} = pcspreprocessController.getPCSData(pmvtId)
                    layers.forEach(item => {
                        var {effectType, items} = item,
                            newImageName = [];
                        // 如果有effectType字段时 则有key
                        if (effectType) {
                            items.forEach(mapItem => {
                                var {clazz, imageName} = mapItem;
                                if (clazz === 'UploadPicture') {
                                    imageName && newImageName.push(imageName);
                                }
                            })

                            newImageName.length && result.push({
                                effect: effectType,
                                imagePageContentPaths: newImageName
                            })
                        }
                    })

                    return result;
                },
                // 跳过编辑时触发的第一次监听
                changeStoreFun: function (store, pmvtId) {
                    var me = this,
                        form = me.ownerCt,
                        _idComp = form.getComponent('_id'),
                        id = _idComp.getValue();

                    if (!me.isEdit && id) {
                        me.isEdit++;
                    }else{
                        store.proxy.data = me.getPCSDataList(pmvtId);
                        store.load();
                    }
                },
                listeners: {
                    change: function (comp, newValue, oldValue) {
                        var value = comp.getArrayValue(),
                            container = comp.ownerCt,
                            productMaterialViewTypeCode = container.getComponent('productMaterialViewTypeCode'),
                            productMaterialViewTypeId = container.getComponent('productMaterialViewTypeId'),
                            materialViewTypeCode = container.getComponent('materialViewTypeCode'),
                            materialPathComp = container.getComponent('materialPath'),
                            materialPath = value.materialPath,
                            pmvtId = value?._id,
                            pageContentEffectConfigs = container.getComponent('pageContentEffectConfigs'),
                            store = pageContentEffectConfigs.gridConfig.store,
                            data = store.proxy.data;

                        container.pmvtId = value?._id ?? 0;

                        if (value.clazz == 'com.qpp.cgp.domain.bom.MaterialMvt') {//mmvt
                            materialViewTypeCode.setValue(value.code);
                            productMaterialViewTypeCode.setValue(null);
                            productMaterialViewTypeId.setValue(null);
                        } else if (value.clazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {//pmvt
                            //设置productMaterialViewTypeCode
                            productMaterialViewTypeCode.setValue(value.code);
                            productMaterialViewTypeId.setValue(value.productMaterialViewTypeId);
                            materialViewTypeCode.setValue('');
                        }
                        materialPathComp.setValue(materialPath);

                        comp.changeStoreFun(store, pmvtId);
                    }
                },
                productConfigDesignId: productConfigDesignId,
            },
            //数据pmvt上面的productMaterialViewTypeId
            {
                xtype: 'hiddenfield',
                name: 'productMaterialViewTypeId',
                itemId: 'productMaterialViewTypeId',
                allowBlank: true,
                fieldLabel: 'productMaterialViewTypeId',
            },
            {
                xtype: 'hiddenfield',
                name: 'productMaterialViewTypeCode',
                itemId: 'productMaterialViewTypeCode',
                allowBlank: true,
                fieldLabel: 'PMVT代码',
            },
            //mmvtCode
            {
                xtype: 'hiddenfield',
                name: 'materialViewTypeCode',
                itemId: 'materialViewTypeCode',
                allowBlank: true,
                fieldLabel: 'MMVTCode',
            },
            //选择了mmvt后必须填materialPath
            {
                xtype: 'hiddenfield',
                name: 'materialPath',
                itemId: 'materialPath',
                allowBlank: true,
                fieldLabel: 'materialPath',
            },
            {
                xtype: 'numberfield',
                minValue: 0,
                step: 0.01,
                fieldLabel: i18n.getKey('ratioOffset'),
                name: 'ratioOffset',
                itemId: 'ratioOffset'
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('定制面位置(side)'),
                name: 'side',
                itemId: 'side',
                readOnly: isReadOnly,
                fieldStyle: isReadOnly ? 'background-color: silver' : null,
                tipInfo: JSTransformHtml('指定下单数据中side字段的值,把下单数据中指定side值的图片数据取出来,下单数据如下：<br>      ' +
                    '<pre> ' +
                    JSON.stringify(exampleStr, null, 2) +
                    '</pre>')
            },
            {
                xtype: 'definitiontextset',
                name: 'definition',
                title: i18n.getKey('definition') + i18n.getKey('config')
            },

            {
                xtype: 'multicombobox',
                itemId: 'allowFormats',
                colspan: 2,
                name: 'allowFormats',
                editable: false,
                multiSelect: true,
                displayField: 'key',
                valueField: 'value',
                allowBlank: false,
                labelWidth: 120,
                fieldLabel: i18n.getKey('allowCusFormats'),
                value: ['jpg', 'png', 'bmp', 'jpeg', 'pdf'],
                store: {
                    fields: ['key', 'value'],
                    data: [
                        {
                            'key': 'jpg',
                            'value': 'jpg'
                        },
                        {
                            'key': 'png',
                            'value': 'png'
                        },
                        {
                            'key': 'bmp',
                            'value': 'bmp'
                        },
                        {
                            'key': 'jpeg',
                            'value': 'jpeg'
                        },
                        {
                            'key': 'pdf',
                            'value': 'pdf'
                        }
                    ]
                },
                diyGetValue: function () {
                    var me = this;
                    return me.getValue();
                },
                diySetValue: function (data) {
                    var me = this;
                    if (data.length) {
                        me.setValue(data);
                    }else {
                        me.setValue(me.value);
                    }
                }
            }
        ],
        listeners: {
            afterrender: function () {
                var page = this;
                var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                var productId = builderConfigTab.productId;
                var isLock = JSCheckProductIsLock(productId);
                if (isLock) {
                    JSLockConfig(page);
                }
            }
        }

    });

    var createImageGrid = function (imageData) {
        if (Ext.isEmpty(imageData)) {
            imageData = [];
        }
        var optionGrid = {
            selModel: new Ext.selection.RowModel({
                mode: 'MULTI'
            }),
            store: Ext.create('Ext.data.Store', {
                fields: [
                    {
                        name: 'clazz',
                        type: 'string',
                        defaultValue: 'com.qpp.cgp.domain.product.config.ImageIntegrationEffectConfig'
                    },
                    {name: 'imagePageContentPaths', type: 'array'},
                    {name: 'effect', type: 'string'}
                ],
                autoSync: true,
                data: imageData
            }),
            height: 200,
            width: 655,
            columns: [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    width: 50,
                    sortable: false,
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: 'Edit',
                            disabled: isReadOnly,
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                var record = store.getAt(rowIndex);
                                controller.editImageUrl(form.pmvtId, record, store);
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            disabled: isReadOnly,
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                var record = store.getAt(rowIndex);
                                store.remove(record);
                            }
                        }
                    ]
                },
                {
                    text: i18n.getKey('用途(effect)'),
                    width: 200,
                    sortable: false,
                    dataIndex: 'effect'
                },
                {
                    text: i18n.getKey('目标路径'),
                    flex: 1,
                    sortable: false,
                    dataIndex: 'imagePageContentPaths',
                    renderer: function (value, metadata, record) {
                        var dispalyValue = value.join(' <font color="red">|</font> ');
                        return JSAutoWordWrapStr(dispalyValue);
                    }
                }
            ],
            tbar: [
                {
                    text: i18n.getKey('addOption'),
                    iconCls: 'icon_create',
                    disabled: isReadOnly,
                    handler: function () {
                        var store = optionGrid.store;
                        controller.editImageUrl(form.pmvtId, null, store);
                    }
                },
                {
                    iconCls: 'icon_help',
                    componentCls: 'btnOnlyIconV2',
                    tooltip: (
                        '用于指明下单的图片数据,要放到pc中的哪个位置<br>' +
                        '用途(effect):下单数据里面的effect字段,用于和下单数据关联<br>' +
                        '目标路径：下单数量对应side的图片数据将填充到该配置指定的位置上'
                    ),
                }
            ]

        };
        return Ext.create("Ext.ux.form.GridField", {
            name: 'pageContentEffectConfigs',
            fieldLabel: i18n.getKey('图片目标位置'),
            itemId: 'pageContentEffectConfigs',
            id: 'pageContentEffectConfigs',
            xtype: 'gridfield',
            gridConfig: optionGrid,
            msgTarget: 'side',
            allowBlank: false,
            colspan: 2
        });
    };
    if (editOrNew == 'new') {
        form.add(createImageGrid([]));
    }
    if (editOrNew == 'modify') {
        store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.store.ImageIntegrationConfigsStore', {
            params: {
                filter: Ext.JSON.encode(
                    [
                        {"name": "_id", "value": recordId, "type": "string"}
                    ]
                )
            }
        });
        store.on('load', function () {
            for (var i = 0; i < form.items.items.length; i++) {
                var name = form.items.items[i].getName();
                var value = store.getAt(0).get(name + '');
                var item = form.items.items[i];
                if (item.diySetValue) {
                    item.diySetValue(value);
                } else if (item.setValue) {
                    if (item.name == 'definition') {
                        item.setValue({
                            dpi: store.getAt(0).get('dpi'),
                            minWidth: store.getAt(0).get('minWidth'),
                            minHeight: store.getAt(0).get('minHeight')
                        })
                    } else {
                        item.setValue(value);
                    }
                }
            }
            var imageData = store.getAt(0).get('pageContentEffectConfigs');
            form.add(createImageGrid(imageData));
        })
    }
    page.add(form);

});
