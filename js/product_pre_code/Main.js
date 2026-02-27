/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.Loader.syncRequire([])
Ext.onReady(function () {
    var controller = Ext.create('CGP.product_pre_code.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('产品MD5前缀'),
        block: 'product_pre_code',
        editPage: 'edit.html',
        tbarCfg: {
            btnHelp: {
                handler: function () {
                    var str = '说明1 可以为产品生成的MD5码指定一个前缀,用于处理SKU属性列表一样，但是不为同一产品的情况<br>';
                    JSShowConfigHelp(str);
                }
            },
            btnDelete: {
                handler: function (btn) {
                    var queryGrid = btn.ownerCt.ownerCt.ownerCt;
                    var grid = queryGrid.grid;
                    var selection = grid.selectedRecords;
                    var ids = selection.keys;
                    controller.deleteConfig(grid, ids);
                }
            },
        },
        gridCfg: {
            store: Ext.create("CGP.product_pre_code.store.ProductPreCodeStore"),
            deleteActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {
                var grid = gridview.ownerCt;
                var id = record.get('_id');
                controller.deleteConfig(grid, [id]);
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    width: 120,
                },
                {
                    text: i18n.getKey('MD5前缀'),
                    dataIndex: 'preCode',
                    width: 200
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('生效环境'),
                    dataIndex: 'applicationMode',
                    width: 150,
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('产品列表'),
                    dataIndex: 'productIds',
                    flex: 1,
                    getDisplayName: function (value, metaData, record) {
                        return '<a class="atag_display">查看详情</a>';
                    },
                    clickHandler: function (value, metaData, record) {
                        controller.showProductList(value);
                    }
                },

            ]
        },
        filterCfg: {
            items: [
                {
                    xtype: 'numberfield',
                    name: '_id',
                    hideTrigger: true,
                    isLike: false,
                    allowDecimals: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                }, {
                    xtype: 'textfield',
                    name: 'preCode',
                    fieldLabel: i18n.getKey('MD5前缀'),
                    itemId: 'preCode'
                }, {
                    xtype: 'textfield',
                    name: 'productId',
                    isLike:false,
                    fieldLabel: i18n.getKey('产品编号'),
                    itemId: 'productId'
                },
                {
                    xtype: 'combo',
                    name: 'applicationMode',
                    itemId: 'applicationMode',
                    fieldLabel: i18n.getKey('生效环境'),
                    valueField: 'value',
                    displayField: 'display',
                    isLike:false,
                    editable: false,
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
