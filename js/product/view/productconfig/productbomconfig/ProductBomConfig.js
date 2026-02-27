Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.view.ModifyVersionColumn',
    'CGP.product.view.productconfig.productbomconfig.view.MaterialMVTReuse',
    'CGP.product.view.productconfig.view.VersionedProductAttributeColumn',
])
Ext.onReady(function () {
    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
    var store = Ext.create('CGP.product.view.productconfig.productbomconfig.store.ProductBomConfigStore', {
        /*params: {
         filter : '[{"name":"builderConfig.id","value":'+builderConfigTab.builderConfigId+',"type":"number"}]'
         }*/
    });
    var productId = builderConfigTab.productId;
    var status = {'0': '删除', '1': '草稿', '2': '测试', '3': '上线'};
    var controller = Ext.create('CGP.product.view.productconfig.controller.Controller');
    var productType = builderConfigTab.productType,
        productMockupController = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller');

    // 接收iframe数据 刷新store
    productMockupController.loadStore(store);

    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('builderBomConfig'),
        block: 'product',
        // 编辑页面
        editPage: 'builderbomconfigedit.html',
        height: '100%',
        listeners: {
            afterload: function (p) {
                var url = 'api/productConfigBoms/';
                controller.addSingleProductCopyButton(p, builderConfigTab.productConfigId, url, true, builderConfigTab.isLock);
            },
            afterrender: function () {
                var page = this;
                var isLock = JSCheckProductIsLock(productId);
                if (isLock) {
                    JSLockConfig(page);
                }
            }
        },
        tbarCfg: {
            disabledButtons: ['delete'],
            btnCreate: {
                handler: function () {
                    builderConfigTab.addBuilderBomConfigEditTab(null, i18n.getKey('productBomConfig'));
                }
            },
            btnHelp: {
                text: '<font color="red">Bom配置相关说明</font>',
                width: 150,
                handler: function () {
                    var str = '  1 上线的Bom配置<font color="red">会有系统缓存</font>,也就是说该Bom上所有关联配置的修改不会生效<br>' +
                        '  2 release环境只会拿到<font color="red">最新上线状态的Bom</font>，以及所有状态为上线的相关配置<br>' +
                        '  3 非release环境会获取到<font color="red">最新非草稿的Bom配置</font>，以及所有状态为非草稿的最新相关配置<br>' +
                        '  4 只能在<font color="red">测试状态的Bom</font>，以及相关测试状态的配置上可以升级子版本<br>' +
                        '  5 如果产品的sku属性值组合能找到<font color="red">一个已经存在的sku产品</font>，则不会生成新的sku产品和跑相关配置<br>如果要重新生成Sku产品和跑相关配置,需要升级子版本或者添加新的Bom配置<br>';
                    var win = Ext.create('Ext.window.Window', {
                        title: 'Bom配置相关说明',
                        width: 650,
                        height: 250,
                        modal: true,
                        layout: {
                            type: 'vbox',
                            align: 'center',
                            pack: 'center'
                        },
                        items: [
                            {
                                xtype: 'component',
                                width: 600,
                                html: `<div style="text-align: center;"><font style="font-weight: bold;font-size: 16px">${str}</font><div>`
                            }
                        ]
                    });
                    win.show();
                }
            }
        },
        gridCfg: {
            // store是指store.js
            store: store,
            frame: false,
            multiSelect: false,
            selType: 'checkboxmodel',
            selModel: Ext.create("Ext.selection.CheckboxModel", {
                injectCheckbox: 0,//checkbox位于哪一列，默认值为0
                mode: "single",//multi,simple,single；默认为多选multi
                checkOnly: false,//如果值为true，则只用点击checkbox列才能选中此条记录
                allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                enableKeyNav: true,//开启/关闭在网格内的键盘导航。
                showHeaderCheckbox: false,//如果此项为false在复选框列头将不显示.,
                hideHeaders: true

            }),
            editActionHandler: showTabEdit,
            bodyStyle: 'overflow-x:hidden;',
            deleteAction: false,
            columnWidth: 150,
            columnDefaults: {
                tdCls: 'vertical-middle'
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: 'id',
                    itemId: 'id',
                    sortable: true,
                    width: 100
                },
                {
                    sortable: false,
                    text: i18n.getKey('operation'),
                    width: 120,
                    dataIndex: 'productMaterialId',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        const relevancyNumber = record.get('productMaterialCount');
                        return {
                            xtype: 'button',
                            text: i18n.getKey('options'),
                            width: '100%',
                            flex: 1,
                            height: 26,
                            ui: 'default-toolbar-small',
                            menu: [
                                {
                                    text: i18n.getKey('check') + i18n.getKey('productComponentConfig'),
                                    disabledCls: 'menu-item-display-none',
                                    handler: function (btn) {
                                        builderConfigTab.productBomPrintConfig(productId, record.getId(), value);
                                    }
                                },
                                {
                                    text: i18n.getKey('mbom审核、分配') + i18n.getKey('config'),
                                    disabledCls: 'menu-item-display-none',
                                    handler: function (btn) {
                                        builderConfigTab.mbomAuditAndDistribute(value);
                                    }
                                },
                                {

                                    text: i18n.getKey('product') + i18n.getKey('description') + i18n.getKey('info'),
                                    handler: function (btn) {
                                        var bomId = record.get('id');
                                        var materialId = record.get('productMaterialId');
                                        JSOpen({
                                            id: 'productdescriptioninfo',
                                            url: path + 'partials/materialdescriptioninfo/productdescriptioninfo.html' +
                                                '?materialId=' + materialId +
                                                '&productId=' + productId +
                                                '&bomId=' + bomId +
                                                '&productBomConfigId=' + bomId,
                                            title: i18n.getKey('product') + i18n.getKey('description') + i18n.getKey('info'),
                                            refresh: true
                                        });
                                    }
                                },
                                {
                                    text: i18n.getKey('管理子产品配置'),
                                    disabled: relevancyNumber === 0,
                                    handler: function (btn) {
                                        var productBomId = record.get('id'),
                                            materialName = record.get('materialName'),
                                            materialId = record.get('productMaterialId');
                                        JSOpen({
                                            id: 'material_mvt_copy',
                                            url: path + 'partials/product/productconfig/materialmvtcopy.html' +
                                                '?productBomId=' + productBomId +
                                                '&materialName=' + encodeURIComponent(materialName) +
                                                '&materialId=' + materialId +
                                                '&productId=' + productId,
                                            title: i18n.getKey('管理子产品配置'),
                                            refresh: true
                                        })
                                    },
                                },
                                {
                                    text: i18n.getKey('主组件配置'),
                                    handler: function (btn) {
                                        var bomId = record.get('id'),
                                            materialId = record.get('productMaterialId'),
                                            url = adminPath + `api/materials/${materialId}/dto`,
                                            controller = Ext.create('CGP.material.controller.Controller'),
                                            MaterialData = controller.getQuery(url);

                                        controller.createSelectMainMaterial(MaterialData, 'product', bomId);
                                    }
                                },
                                {
                                    text: i18n.getKey('随机卡配置'),
                                    disabledCls: 'menu-item-display-none',
                                    // hidden: true,
                                    handler: function () {
                                        var bomId = record.get('id'),
                                            controller = Ext.create('CGP.randomcardconfig.controller.Controller'),
                                            attributeVersionId = JSGetQueryString('attributeVersionId') || '',
                                            materialId = record.get('productMaterialId'),
                                            designMethodConfigData = controller.getDesignMethodConfigData(bomId)

                                        if (!!designMethodConfigData) { //bom已存在配置
                                            var designConfigId = designMethodConfigData['_id'];

                                            JSOpen({
                                                id: 'defaultproductpicture_edit',
                                                url: path + 'partials/randomcardconfig/main.html' +
                                                    '?bomId=' + bomId +
                                                    '&productId=' + productId +
                                                    '&materialId=' + materialId +
                                                    '&designConfigId=' + designConfigId +
                                                    '&attributeVersionId=' + attributeVersionId,
                                                title: i18n.getKey('随机卡配置') + '(bomConfigId:' + bomId + ')',
                                                refresh: true
                                            });
                                        } else {
                                            controller.createDesignMethodConfig(bomId, function (data) {
                                                var designConfigId = data['_id'];

                                                JSOpen({
                                                    id: 'defaultproductpicture_edit',
                                                    url: path + 'partials/randomcardconfig/main.html' +
                                                        '?bomId=' + bomId +
                                                        '&productId=' + productId +
                                                        '&materialId=' + materialId +
                                                        '&designConfigId=' + designConfigId +
                                                        '&attributeVersionId=' + attributeVersionId,
                                                    title: i18n.getKey('随机卡配置') + '(bomConfigId:' + bomId + ')',
                                                    refresh: true
                                                });
                                            });
                                        }


                                    }
                                },

                            ]
                        }
                    }
                },
                {
                    text: i18n.getKey('status'),
                    dataIndex: 'status',
                    itemId: 'status',
                    renderer: function (value, metaData, record) {
                        return status[value];
                    }
                },
                {
                    text: i18n.getKey('type'),
                    dataIndex: 'type',
                    itemId: 'type'
                },
                {
                    text: i18n.getKey('configVersion'),
                    dataIndex: 'configVersion',
                    itemId: 'configVersion',
                    renderer: function (value) {
                        return '<font color="green">' + value + '</font>'
                    }
                },
                {
                    xtype: 'modify_version_column',
                    productType: productType,
                },
                {
                    text: i18n.getKey('configValue'),
                    width: 200,
                    dataIndex: 'configValue',
                    itemId: 'configValue'
                },
                {
                    text: i18n.getKey('description'),
                    width: 200,
                    dataIndex: 'description',
                    itemId: 'description'
                },
                {
                    text: i18n.getKey('builderContext'),
                    dataIndex: 'context',
                    width: 110,
                    itemId: 'context'
                },
                {
                    text: i18n.getKey('schemaVersion'),
                    dataIndex: 'schemaVersion',
                    width: 110,
                    itemId: 'schemaVersion'
                },
                {
                    text: i18n.getKey('productMaterialId'),
                    dataIndex: 'productMaterialId',
                    minWidth: 180,
                    xtype: 'componentcolumn',
                    itemId: 'productMaterialId',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + i18n.getKey('materialInfo');
                        const relevancyNumber = record.get('productMaterialCount'),
                            relevancyText = relevancyNumber ? `(关联产品
                                    : ${relevancyNumber}
                                    )
                                        ` : '';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" style="color: blue">' + value + '</a>' + JSCreateFont('#c13127', false, relevancyText),
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        controller.checkMaterial(value);
                                    });
                                }
                            }
                        }
                    }
                },
                {
                    xtype: 'versioned_product_attribute_column',
                    productId: productId,
                    hidden: Ext.isEmpty(JSGetQueryString('versionedAttribute._id')),
                },
                {
                    dataIndex: 'sourceConfigId',
                    text: i18n.getKey('源配置Id'),
                    flex: 1,
                    minWidth: 120
                }

            ],
            listeners: {
                viewready: function (view) {//当表格视图可用时触发(使用此事件来选择默认的行)。
                    document.querySelectorAll(".x-column-header-inner")[0].parentNode.removeChild(document.querySelectorAll(".x-column-header-inner")[0])
                }
            }
        },
        filterCfg: {
            header: false,
            items: [
                {
                    name: 'id',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: "configVersion",
                    xtype: "numberfield",
                    fieldLabel: i18n.getKey('configVersion'),
                    itemId: 'configVersion'
                },
                {
                    name: "status",
                    xtype: "combo",
                    editable: false,
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            {name: 'name', type: 'string'},
                            {name: 'value', type: 'int'}
                        ],
                        data: [
                            {name: '草稿', value: 1},
                            {name: '测试', value: 2},
                            {name: '上线', value: 3}
                        ]
                    }),
                    fieldLabel: i18n.getKey('status'),
                    displayField: 'name',
                    valueField: 'value',
                    queryMode: 'local',
                    itemId: 'status'
                },
                {
                    name: "productConfigId",
                    xtype: "numberfield",
                    hidden: true,
                    fieldLabel: i18n.getKey('productConfigId'),
                    value: builderConfigTab.productConfigId,
                    itemId: 'builderConfigId'
                },
                {
                    name: "type",
                    xtype: "combo",
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'type',
                    editable: false,
                    store: Ext.create('CGP.product.view.productconfig.productbomconfig.store.BomTypeStore'),
                    displayField: 'code',
                    valueField: 'code'
                },
                {
                    name: "context",
                    xtype: "combo",
                    fieldLabel: i18n.getKey('builderContext'),
                    itemId: 'context',
                    editable: false,
                    store: Ext.create('CGP.product.view.productconfig.store.ProductContexts'),
                    displayField: 'code',
                    valueField: 'code'
                },
                {
                    name: "versionedAttribute._id",
                    xtype: "hiddenfield",
                    isLike: false,
                    fieldLabel: i18n.getKey('versionedAttribute._id'),
                    itemId: 'versionedAttribute._id',
                }
            ]
        }
    });


    function showTabEdit(gridview, recordIndex, cellIndex, fun, button, record) {
        var id = record.getId();
        builderConfigTab.addBuilderBomConfigEditTab(id, i18n.getKey('productBomConfig'));
    }
});
