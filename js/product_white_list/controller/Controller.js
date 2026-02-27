/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_white_list.controller.Controller", {
    /**
     * 删除白名单里面的产品
     */
    deleteWhiteListProduct: function (outGrid, productIds) {
        if (productIds && productIds.length > 0) {
            Ext.Msg.confirm('提示', '是否确认删除?', function (selector) {
                if (selector == 'yes') {
                    var jsonData = {
                        productIds: productIds,
                        applicationMode: JSGetQueryString('applicationMode')
                    }
                    var url = adminPath + `api/productMergerCalculatePriceFilters/remove`;
                    JSAjaxRequest(url, 'POST', true, jsonData, '删除成功！', function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                outGrid.store.load();
                            }
                        }
                    });
                }
            });
        }
    },
    /**
     * 添加产品到白名单
     */
    addWhiteListProduct: function (outGrid) {
        var win = Ext.create('Ext.window.Window', {
            title: '添加产品',
            modal: true,
            constrain: true,
            layout: 'fit',
            width: 1000,
            height: 600,
            items: [
                {
                    xtype: 'searchcontainer',
                    itemId: 'grid',
                    gridCfg: {
                        store: Ext.create('Ext.data.Store', {
                            autoLoad: true,
                            pageSize: 25,
                            fields: ['productId', 'name', 'model', 'applicationMode'],
                            proxy: {
                                type: 'uxrest',
                                url: adminPath + 'api/productMergerCalculatePriceFilters/not-in-whitelist',
                                reader: {
                                    type: 'json',
                                    root: 'data.content'
                                }
                            },
                        }),
                        deleteAction: false,
                        editAction: false,
                        columns: [
                            {
                                text: '产品编号',
                                dataIndex: 'productId',
                                width: 120,
                            },
                            {
                                xtype: 'auto_bread_word_column',
                                text: i18n.getKey('model'),
                                flex: 1,
                                dataIndex: 'model',
                            },
                            {
                                xtype: 'auto_bread_word_column',
                                text: i18n.getKey('name'),
                                flex: 1,
                                dataIndex: 'name'
                            }
                        ],
                    },
                    filterCfg: {
                        header: false,
                        minHeight: 60,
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
                                fieldLabel: i18n.getKey('applicationMode'),
                                valueField: 'value',
                                displayField: 'display',
                                editable: false,
                                hidden: true,
                                isLike: false,
                                value: JSGetQueryString('applicationMode'),
                                store: {
                                    xtype: 'store',
                                    fields: ['value', 'display'],
                                    data: [{
                                        value: 'Stage',
                                        display: 'Stage'
                                    }, {
                                        value: 'Production',
                                        display: 'Production'
                                    }]
                                }
                            },
                        ]
                    }
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var grid = win.getComponent('grid');
                        var selection = grid.grid.getSelectionModel().getSelection();
                        if (selection.length > 0) {
                            var url = adminPath + `api/productMergerCalculatePriceFilters/add`;
                            var ids = selection.map(function (item) {
                                return item.get('productId');
                            });
                            var jsonData = {
                                applicationMode: JSGetQueryString('applicationMode'),
                                productIds: ids
                            }
                            JSAjaxRequest(url, 'POST', true, jsonData, null, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        outGrid.store.load();
                                        win.close();
                                    }
                                }
                            }, true);
                        }
                    }
                }
            }
        });
        win.show();
    }


});