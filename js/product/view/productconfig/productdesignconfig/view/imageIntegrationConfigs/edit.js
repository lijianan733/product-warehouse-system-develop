/**
 * Created by nan on 2017/12/12.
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
    var productConfigDesignId = parseInt(JSGetQueryString('productConfigDesignId'));
    var controller = Ext.create('CGP.product.view.productconfig.controller.Controller');
    var productMaterialViewTypeStore = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.store.MaterialViewType', {
        params: {
            filter: '[{"name":"productConfigDesignId","value":' + productConfigDesignId + ',"type":"number"}]'
        }
    });
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var store = '';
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
    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
    var isNormalSku = builderConfigTab.isNormalSku;
    var isReadOnly = isNormalSku && (!Ext.isEmpty(recordId));
    var form = Ext.create('Ext.ux.form.ErrorStrickForm', {
        isValidForItems: true,
        layout: {
            type: 'table',
            columns: 2
        },
        defaults: {
            margin: 5,
            width: 375,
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
                listeners: {
                    change: function (comp, newValue, oldValue) {
                        var value = comp.getArrayValue();
                        var productMaterialViewTypeCode = comp.ownerCt.getComponent('productMaterialViewTypeCode');
                        var productMaterialViewTypeId = comp.ownerCt.getComponent('productMaterialViewTypeId');
                        var materialViewTypeCode = comp.ownerCt.getComponent('materialViewTypeCode');
                        var materialPathComp = comp.ownerCt.getComponent('materialPath');
                        var mvtId = comp.ownerCt.getComponent('mvtId');
                        mvtId.setValue(value._id);
                        var materialPath = value.materialPath;
                        comp.ownerCt.pmvtId = value?._id ?? 0;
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
                    }
                },
                productConfigDesignId: productConfigDesignId,
            },
            //数据pmvt上面的productMaterialViewTypeId
            {
                xtype: 'hiddenfield',
                name: 'mvtId',
                itemId: 'mvtId',
                allowBlank: true,
                fieldLabel: 'mvtId',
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
                xtype: 'definitiontextset',
                name: 'definition',
                rowspan: 2,
                title: i18n.getKey('definition') + i18n.getKey('config')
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
                colspan: 2,
                fieldLabel: i18n.getKey('side'),
                name: 'side',
                itemId: 'side',
                readOnly: isReadOnly,
                fieldStyle: isReadOnly ? 'background-color: silver' : null,
                tipInfo: JSTransformHtml('一个标识,用于选定PC和获取到下单数据中同名的图片数据,如：<br>      ' +
                    '<pre> 下单数据= [\n        {\n            "qty": 10,\n          ' +
                    '  "imageProject": {\n                "productId": "sku产品Id",\n         ' +
                    '       "comparisonThumbnail": "图片URL",\n  ' +
                    '              "content": [\n                    {\n                        "side": "定制面位置",\n      ' +
                    '                  "image": "图片URL"\n        ' +
                    '            }\n                ]\n            },\n            "comment": "test",\n      ' +
                    '      "customsUnitPrice": 33.3\n        }\n    ]' +
                    '</pre>')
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
                    {name: 'imageUrl', type: 'string'},
                    {name: 'value', type: 'string'}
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
                                controller.openEditImageUrlWindow(page, record, store);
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
                    text: i18n.getKey('value'),
                    flex: 1,
                    sortable: false,
                    dataIndex: 'value'

                }
            ],
            tbar: [
                {
                    text: i18n.getKey('addOption'),
                    iconCls: 'icon_create',
                    disabled: isReadOnly,
                    handler: function () {
                        var store = optionGrid.store;
                        controller.openEditImageUrlWindow(page, null, store);
                    }
                }
            ]

        };
        return Ext.create("Ext.ux.form.GridField", {
            name: 'imagePageContentPaths',
            fieldLabel: i18n.getKey('imagePageContentPaths'),
            itemId: 'imagePageContentPaths',
            id: 'imagePageContentPaths',
            xtype: 'gridfield',
            //labelAlign: 'top',
            gridConfig: optionGrid,
            msgTarget: 'under',
            allowBlank: false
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
                }/*else if(item.name = 'definition'){
                    item.setValue({
                        dpi: store.getAt(0).get('dpi'),
                        minWidth: store.getAt(0).get('minWidth'),
                        maxHeight: store.getAt(0).get('height')
                    })
                }*/ else if (item.setValue) {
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
            var imagePageContentPaths = store.getAt(0).get('imagePageContentPaths');
            var imageData = [];
            for (var i = 0; i < imagePageContentPaths.length; i++) {
                var imageDataItem = {imageUrl: '', value: ''};
                imageDataItem.imageUrl = "imageurl" + i;
                imageDataItem.value = imagePageContentPaths[i];
                imageData.push(imageDataItem);
            }

            form.add(createImageGrid(imageData));
        })
    }
    page.add(form);

});
