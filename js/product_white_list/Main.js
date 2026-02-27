/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.Loader.syncRequire([])
Ext.onReady(function () {
    var controller = Ext.create('CGP.product_white_list.controller.Controller');
    var applicationMode = JSGetQueryString('applicationMode');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('合并计价产品白名单'),
        block: 'product_white_list',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                handler: function (btn) {
                    var queryGrid = btn.ownerCt.ownerCt.ownerCt;
                    var grid = queryGrid.grid;
                    controller.addWhiteListProduct(grid, applicationMode);
                }
            },
            btnDelete: {
                handler: function (btn) {
                    var queryGrid = btn.ownerCt.ownerCt.ownerCt;
                    var grid = queryGrid.grid;
                    var selection = grid.selectedRecords;
                    var ids = selection.keys;
                    controller.deleteWhiteListProduct(grid, ids, applicationMode);
                }
            },
            btnHelp: {
                handler: function () {
                    var str = '规则1 白名单内的产品，在下单的时候会进行合并计价的判断,判断是否可以进行合并计价<br>';
                    JSShowConfigHelp(str);
                }
            }
        },
        gridCfg: {
            store: Ext.create("CGP.product_white_list.store.ProductWhiteListStore"),
            editAction: false,
            deleteActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {
                var grid = gridview.ownerCt;
                var productId = record.get('productId');
                controller.deleteWhiteListProduct(grid, [productId], applicationMode);
            },
            columns: [
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('产品编号'),
                    dataIndex: 'productId',
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'productpage',
                            url: path + 'partials/product/product.html?id=' + value,
                            title: i18n.getKey('product'),
                            refresh: true
                        });
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('model'),
                    dataIndex: 'model',
                    width: 200
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    width: 200
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('生效环境'),
                    dataIndex: 'applicationMode',
                    width: 200,
                    flex: 1,
                },
            ]
        },
        filterCfg: {
            items: [
               {
                    xtype: 'textfield',
                    name: 'productId',
                    isLike: false,
                    fieldLabel: i18n.getKey('产品编号'),
                    itemId: 'productId'
                }, {
                    xtype: 'textfield',
                    name: 'model',
                    fieldLabel: i18n.getKey('model'),
                    itemId: 'model'
                }, {
                    xtype: 'textfield',
                    name: 'name',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    xtype: 'combo',
                    name: 'applicationMode',
                    itemId: 'applicationMode',
                    fieldLabel: i18n.getKey('生效环境'),
                    valueField: 'value',
                    displayField: 'display',
                    editable: false,
                    value: applicationMode,
                    hidden: true,
                    isLike: false,
                    store: {
                        xtype: 'store',
                        fields: ['value', 'display'],
                        data: [
                            {
                                value: 'Stage',
                                display: 'Stage'
                            }, {
                                value: 'Production',
                                display: 'Production'
                            }
                        ]
                    }
                },
            ]
        }
    });
});
