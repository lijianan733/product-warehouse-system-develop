/**
 * Created by nan on 2017/12/12.
 */
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'border'
    })
    var productConfigDesignId = parseInt(JSGetQueryString('productConfigDesignId'));
    var productBomConfigId = parseInt(JSGetQueryString('productBomConfigId'));
    var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.jsoncustomizeconfig.store.JsonCustomize', {
        params: {
            filter: '[{"name":"productConfigDesignId","value":' + productConfigDesignId + ',"type":"number"}]'
        }
    });
    var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.controller.Controller');
    var JsoncustomizeController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.jsoncustomizeconfig.controller.Jsoncustomizeconfig');
    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
    var isNormalSku = builderConfigTab.isNormalSku;
    var grid = Ext.create('CGP.common.commoncomp.QueryGrid', {
        header: false,
        region: 'center',
        itemId: 'jsonCustomizeConfigGrid',
        gridCfg: {
            editAction: false,
            deleteAction: false,
            selType: 'checkboxmodel',
            store: store,
            tbar: [
                {
                    xtype: 'button',
                    text: i18n.getKey('add'),
                    iconCls: 'icon_create',
                    disabled: isNormalSku,
                    handler: function () {
                        controller.editJsonCustomize(null, store, 'new', productConfigDesignId, productBomConfigId);
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('copy'),
                    iconCls: 'icon_copy',
                    disabled: isNormalSku,
                    handler: function (btn) {
                        JsoncustomizeController.copyHandler(grid.grid);
                    }
                }
            ],
            columnDefaults: {
                tdCls: 'vertical-middle',
                width: 150
            },
            multiSelect: true,

            columns: [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    sortable: false,
                    resizable: false,
                    width: 70,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: i18n.getKey('edit') + i18n.getKey('imageIntegrationConfig'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                controller.editJsonCustomize(record.data, store, 'modify', productConfigDesignId, productBomConfigId);
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionedit',
                            disabled: isNormalSku,
                            tooltip: i18n.getKey('delete') + i18n.getKey('imageIntegrationConfig'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                controller.deleteJsonCustomize(record.getId(), store);
                            }
                        }
                    ]
                },

                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                    itemId: '_id',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    dataIndex: 'productConfigDesignId',
                    text: i18n.getKey('productConfigDesignId'),
                    itemId: 'productConfigDesignId',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('PMVT/MMVT'),
                    width: 250,
                    dataIndex: '_id',
                    getDisplayName: function (value, metaDate, record) {
                        console.log('xxxxxxxxxxxxxxxx')
                        if (record.get('productMaterialViewType')) {
                            value = record.get('productMaterialViewType');
                            var code = value.code;
                            var str = value.name + '<id:' + value._id + '>';
                            return 'PMVT:<a href="#">' + JSTransformHtml(str) + '</a>;<br>' + (code ? 'code:' + code + ';' : '')
                        } else if (record.get('materialMvt')) {
                            value = record.get('materialMvt');
                            var code = value.code;
                            var str = value.name + '<id:' + value._id + '>';
                            return 'MMVT: <a href="#">' + JSTransformHtml(str) + '</a>;<br>' + (code ? 'code:' + code + ';' : '')
                        }
                    },
                    clickHandler: function (value, metaDate, record) {
                        if (record.get('productMaterialViewType')) {
                            var value = record.get('productMaterialViewType');
                            var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                            var productId = builderConfigTab.productId;
                            var _id = value._id;
                            builderConfigTab.managerProductMaterialViewType(productConfigDesignId, productBomConfigId, productId, null, i18n.getKey('productMaterialViewType'), _id);
                        } else if (record.get('materialMvt')) {
                            var value = record.get('materialMvt');
                            var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                            var _id = value._id;
                            builderConfigTab.managerMMVT(productConfigDesignId, '', _id, productBomConfigId);
                        }
                    }
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'operatorConfigId',
                    text: i18n.getKey('operatorConfigId'),
                    itemId: 'operatorConfigId',
                    getDisplayName: function (value) {
                        return '<a href="#">查看</a>'
                    },
                    clickHandler: function (value, metaDate, record) {
                        JSOpen({
                            id: 'operator' + '_edit',
                            url: path + "partials/pcoperatormanage/bpmn.html?clazzId=" + value + '&createOrEdit=edit',
                            title: i18n.getKey('operatorConfig') + i18n.getKey('edit') + '(' + value + ')',
                            refresh: true
                        })
                    }
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('designDataTypeSchema'),
                    itemId: 'designDataTypeSchema',
                    dataIndex: 'designDataTypeSchema',
                    width: 150,
                    getDisplayName: function (value) {
                        return '<a href="#">' + value.name + '(' + value._id + ')' + '</a>'
                    },
                    clickHandler: function (value, metaDate, record) {
                        JSOpen({
                            id: 'rttypespage',
                            url: path + "partials/rttypes/rttype.html?rtType=" + value._id,
                            title: 'RtType',
                            refresh: true
                        });
                    }
                },
                {
                    dataIndex: 'designDataJsonSchema',
                    text: i18n.getKey('designDataJsonSchema'),
                    itemId: 'designDataJsonSchema',
                    flex: 1,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value ?? '';
                    }
                }
            ],
        },
        filterCfg: {
            header: false,
            defaults: {
                width: 280
            },
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id',
                    isLike: false//设置是否可以模糊查找
                },
                {
                    name: 'productConfigDesignId',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    hidden: true,
                    value: productConfigDesignId,
                    fieldLabel: i18n.getKey('productConfigDesignId'),
                    itemId: 'productConfigDesignId'
                },
                {
                    name: 'productMaterialViewTypeId',
                    xtype: 'textfield',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('productMaterialViewTypeId'),
                    itemId: 'productMaterialViewTypeId'
                }
            ]
        },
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
    page.add(grid);

});