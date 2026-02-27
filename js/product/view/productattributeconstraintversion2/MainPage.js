/**
 * Created by nan on 2019/11/22.
 */
Ext.onReady(function () {
    var productId = parseInt(JSGetQueryString('id'));
    var store = Ext.create('CGP.product.view.productattributeconstraintversion2.store.MultiDiscreteValueConstraint', {
        params: {
            filter: Ext.JSON.encode([{
                name: 'productId',
                type: 'number',
                value: productId
            }])
        }
    });
    var profileStore = Ext.create('CGP.product.view.productattributeprofile.store.ProfileStore', {
        storeId: 'profileStore',//创建一个profileStore用于其他位置引用
        params: {
            filter: Ext.JSON.encode([{
                name: 'productId',
                type: 'number',
                value: productId
            }])
        }
    });
    var mainController = Ext.create('CGP.product.view.productattributeconstraintversion2.controller.Controller');
    var OptionSkuAttributeStore = Ext.create('CGP.product.view.productattributeconstraintversion2.store.SkuAttribute', {
        configurableId: productId
    });
    var skuAttributeStore = Ext.create('CGP.product.view.productattributeconstraintversion2.store.SkuAttribute', {
        configurableId: productId
    });
    OptionSkuAttributeStore.load(function () {
        var onSelectionChange = function (model, records) {
            var rec = records[0];
            if (rec) {
                form.refreshData(rec.getData());
                form.down('toolbar').getComponent('saveButton').setDisabled(false);
                form.setDisabled(false);
                if (!Ext.Object.isEmpty(rec.getData())) {
                }
            }
        }
        OptionSkuAttributeStore.filter(
            {
                filterFn: function (item) {
                    return !Ext.isEmpty(item.get('options'))
                }
            }
        );
        var form = Ext.create('CGP.product.view.productattributeconstraintversion2.view.CenterPanel', {
            productId: productId,
            itemsID: 'editForm',
            configurableId: productId,
            itemId: 'formWithPanel',
            saveDisabled: true,
            region: 'center',
            skuAttributeStore: skuAttributeStore,
            OptionSkuAttributeStore: OptionSkuAttributeStore,
            editOrNew: 'edit',
            store: store
        });
        var grid = Ext.widget('gridpanel', {
            width: 320,
            region: 'west',
            xtype: 'gridpanel',
            autoScroll: true,
            viewConfig: {
                enableTextSelection: true,
            },
            itemId: 'constraintGrid',
            id: 'constraintGrid',
            store: store,
            columns: [
                {
                    xtype: 'rownumberer',
                    tdCls: 'vertical-middle'
                },
                {
                    xtype: 'actioncolumn',
                    tdCls: 'vertical-middle',
                    itemId: 'actioncolumn',
                    width: 35,
                    sortable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            width: 30,
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                /*store.removeAt(rowIndex);*/
                                var recordId = store.getAt(rowIndex).getId();
                                var formToGrid = page.getComponent('formWithPanel');
                                Ext.Msg.confirm('提示', '确认删除？', callback);

                                function callback(id) {
                                    if (id == 'yes') {
                                        mainController.deleteProductAttributeConstraint(recordId, store, formToGrid)
                                    }
                                }
                            }
                        }
                    ]
                },
                {
                    text: i18n.getKey('id'),
                    width: 120,
                    itemId: 'id',
                    resizable: false,
                    tdCls: 'vertical-middle',
                    //sortable: true,
                    menuDisabled: true,
                    dataIndex: '_id'
                },
                {
                    text: i18n.getKey('description'),
                    tdCls: 'vertical-middle',
                    flex: 1,
                    itemId: 'description',
                    dataIndex: 'description',
                    renderer: function (value, metaData, record, rowIndex) {
                        console.log(value);
                        metaData.tdAttr = 'data-qtip="' + value + '"';//显示的文本
                        return value;
                    }
                }
                /* {
                     xtype: 'componentcolumn',
                     itemId: "isActive",
                     flex: 1,
                     tdCls: 'vertical-middle',
                     sortable: false,
                     dataIndex: 'enable',
                     text: i18n.getKey('status'),
                     renderer: function (value, metaData, record, rowIndex) {
                         if (value) {
                             return '<font color="green">已激活</font>';
                         } else {
                             return '<font color="red">未激活</font>';
                         }
                     }
                 }*/],
            bbar: Ext.create('Ext.PagingToolbar', {//底端的分页栏
                store: store,
                displayInfo: true, // 是否 ? 示， 分 ? 信息
                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                emptyMsg: i18n.getKey('noData')
            }),
            tbar: [{
                xtype: 'button',
                iconCls: 'icon_create',
                text: i18n.getKey('create'),
                handler: function (btn) {
                    var leftPanel = btn.ownerCt.ownerCt;
                    var formWithPanel = leftPanel.ownerCt.getComponent('formWithPanel');
                    leftPanel.getSelectionModel().deselectAll();
                    form.setDisabled(false);
                    form.setTitle('新建多属性约束');
                    formWithPanel.refreshData();
                    form.down('toolbar').getComponent('saveButton').setDisabled(false);
                }
            }, {
                xtype: 'button',
                iconCls: 'icon_refresh',
                text: i18n.getKey('refresh'),
                handler: function () {
                    store.load();
                }
            }],
            listeners: {
                selectionchange: onSelectionChange,
            }
        });
        var page = Ext.create('Ext.container.Viewport', {
            defaults: {
                split: true,
                hideCollapseTool: true
            },
            bodyPadding: 5,
            layout: 'border',
            items: [
                grid,
                form
            ],
            listeners: {
                afterrender: function (comp) {
                    var constraintGrid = comp.getComponent('constraintGrid');
                    constraintGrid.getStore().on({
                        load: {
                            fn: function (store, records, success, eOpts) {
                                if (!Ext.isEmpty(records)) {
                                    constraintGrid.getSelectionModel().select(records[0])
                                }

                            }, single: true
                        }
                    })
                }
            }
        });
    });

})
