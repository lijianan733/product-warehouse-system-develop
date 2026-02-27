/**
 * Created by nan on 2017/12/12. 基础pc
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.store.ImageIntegrationConfigsStore'
]);
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.view.ManageImageIntegrationConfigs', {
    extend: 'Ext.container.Viewport',
    layout: 'border',
    initComponent: function () {
        var me = this;
        me.productConfigDesignId = parseInt(me.getQueryString('productConfigDesignId'));
        me.productBomConfigId = parseInt(me.getQueryString('productBomConfigId'));
        var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.store.ImageIntegrationConfigsStore', {
            params: {
                filter: '[{"name":"productConfigDesignId","value":' + me.productConfigDesignId + ',"type":"number"}]'
            },
            listeners: {
                load: function (store, records) {
                    store.filterBy(function (record, id) {
                        var imags = record.get('imagePageContentPaths');
                        return imags && imags.length > 0;
                    })
                }
            }
        });
        var controller = Ext.create('CGP.product.view.productconfig.controller.Controller');
        var imageIntegrationController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.imageIntegrationConfigs.controller.ImageIntegrationConfigs');
        var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
        var isNormalSku = builderConfigTab.isNormalSku;
        var grid = Ext.create('CGP.common.commoncomp.QueryGrid', {
            header: false,
            region: 'center',
            itemId: 'mainGrid',
            gridCfg: {
                editAction: false,
                deleteAction: false,
                showRowNum: false,
                selType: 'checkboxmodel',
                store: store,
                tbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('add'),
                        iconCls: 'icon_create',
                        disabled: isNormalSku,
                        handler: function () {
                            controller.editImageIntegrationConfigs(null, store, 'new', me.productConfigDesignId, me.productBomConfigId);
                        }
                    },
                    {
                        xtype: 'button',
                        iconCls: 'icon_create',
                        disabled: isNormalSku,
                        text: i18n.getKey('batch') + i18n.getKey('create'),
                        handler: function (btn) {
                            imageIntegrationController.batchAdd(store, me.productConfigDesignId, me.productBomConfigId, 'basePC');
                        }
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('copy'),
                        iconCls: 'icon_copy',
                        disabled: isNormalSku,
                        handler: function (btn) {
                            imageIntegrationController.copyHandler(grid.grid);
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
                                    controller.editImageIntegrationConfigs(record.data, store, 'modify', me.productConfigDesignId, me.productBomConfigId);
                                }
                            },
                            {
                                iconCls: 'icon_remove icon_margin',
                                itemId: 'actionedit',
                                disabled: isNormalSku,
                                tooltip: i18n.getKey('delete') + i18n.getKey('imageIntegrationConfig'),
                                handler: function (view, rowIndex, colIndex, a, b, record) {
                                    controller.deleteImageIntegrationConfigs(record.getId(), store);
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
                                builderConfigTab.managerProductMaterialViewType(me.productConfigDesignId, me.productBomConfigId, productId, null, i18n.getKey('productMaterialViewType'), _id);

                            } else if (record.get('materialMvt')) {
                                var value = record.get('materialMvt');
                                var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                                var _id = value._id;
                                builderConfigTab.managerMMVT(me.productConfigDesignId, '', _id, me.productBomConfigId);

                            }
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
                        dataIndex: 'imagePageContentPaths',
                        width: 200,
                        text: i18n.getKey('imagePageContentPaths'),
                        itemId: 'imagePageContentPaths',
                        renderer: function (value, metadata) {
                            var str = '';
                            for (var i = 0; i < value.length; i++) {
                                str += value[i] + '<br>'
                            }
                            metadata.tdAttr = 'data-qtip="' + str + '"';
                            return str;
                        }
                    },
                    {
                        dataIndex: 'side',
                        text: i18n.getKey('side'),
                        itemId: 'side',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
                        }
                    },
                    {
                        dataIndex: 'ratioOffset',
                        text: i18n.getKey('ratioOffset'),
                        itemId: 'ratioOffset',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
                        }
                    },
                    {
                        dataIndex: 'minHeight',
                        text: i18n.getKey('minHeight') + '(' + i18n.getKey('piexl') + ')',
                        itemId: 'minHeight',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
                        }
                    },
                    {
                        dataIndex: 'minWidth',
                        text: i18n.getKey('minWidth') + '(' + i18n.getKey('piexl') + ')',
                        itemId: 'minWidth',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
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
                        value: me.productConfigDesignId,
                        fieldLabel: i18n.getKey('productConfigDesignId'),
                        itemId: 'productConfigDesignId'
                    },
                    {
                        name: 'side',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('side'),
                        itemId: 'side',
                        isLike: false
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
        me.items = [grid];
        me.callParent(arguments);
    },
    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
});