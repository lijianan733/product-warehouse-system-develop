Ext.onReady(function () {
    // 用于下面的资源

    // 初始化资源

    var productId = parseInt(JSGetQueryString('productId'));
    var controller = Ext.create('CGP.product.view.productattributeprofile.controller.Controller');
    var recordCount = 0;
    var ProfileStore = Ext.create('CGP.product.view.productattributeprofile.store.ProfileStore', {

        listeners: {
            load: function (store, record) {
                recordCount = store.getTotalCount();
            }
        }
    });
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('productAttributeProfile'),
        block: 'productattributeprofile',
        editPage: 'edit.html',
        tbarCfg: {
            disabledButtons: ['delete', 'config'],
            btnCreate: {
                xtype: 'splitbutton',
                width: 90,
                handler: function () {
                    controller.editProductAttributeProfile(productId, page, 'create', null, recordCount);
                },
                menu: [
                    {
                        text: i18n.getKey('create') + i18n.getKey('default') + i18n.getKey('profile'),
                        handler: function () {
                            controller.createDefaultProfile(productId, page, recordCount);
                        }
                    }
                ]
            },
            btnHelp: {
                text: i18n.getKey('合并Profile'),
                width: 100,
                iconCls: 'icon_arrow_merge',
                handler: function (btn) {
                    var win = Ext.create('CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.MergeProfileConfigWin', {
                        outGrid: btn.ownerCt.ownerCt,
                        targetProductId: JSGetQueryString('productId'),
                        targetVersionedProductAttributeId: JSGetQueryString('attributeVersionId'),
                        sourceProductId: JSGetQueryString('productId'),
                        sourceVersionedProductAttributeId: JSGetQueryString('attributeVersionId'),
                    });
                    win.show();
                }
            }
        },
        gridCfg: {
            store: ProfileStore,
            frame: false,
            editActionHandler: function (gridview, recordIndex, cellIndex, fun, button, record) {
                var id = record.getId();
                controller.editProductAttributeProfile(productId, page, 'edit', id);
            },
            columnDefaults: {
                autoSizeColumn: true
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: 'id',
                    sortable: true
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    xtype: 'gridcolumn',
                    width: 360,
                    itemId: 'name',
                    sortable: false
                },
                {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    width: 360,
                    itemId: 'code',
                    sortable: false
                },
                {
                    text: i18n.getKey('sorter'),
                    dataIndex: 'sort',
                    xtype: 'gridcolumn',
                    width: 160,
                    itemId: 'sort'
                },
                {
                    text: i18n.getKey('group'),
                    dataIndex: 'groups',
                    flex: 1,
                    xtype: 'arraycolumn',
                    itemId: 'groups',
                    maxLineCount: 3,
                    sortable: false,
                    renderer: function (value) {
                        return value.name;
                    }
                }
            ]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'textfield',
                    hideTrigger: true,
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    id: 'nameSearchField',
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                }, {
                    name: "productId",
                    xtype: "numberfield",
                    hidden: true,
                    value: productId,
                    itemId: 'productId'
                }
            ]
        },
        listeners: {
            afterrender: function () {
                var page = this;
                var productId = parseInt(JSGetQueryString('productId'));
                var isLock = JSCheckProductIsLock(productId);
                if (isLock) {
                    JSLockConfig(page);
                }
            }
        }
    });
});
