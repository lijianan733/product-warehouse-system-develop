/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_pre_code.controller.Controller", {

    /**
     * 删除白名单里面的产品
     */
    deleteConfig: function (outGrid, configIds) {
        if (configIds && configIds.length > 0) {
            Ext.Msg.confirm('提示', '是否确认删除?', function (selector) {
                if (selector == 'yes') {
                    configIds.map(function (configId) {
                        var url = adminPath + `api/attributeValueMD5PreCode/${configId}`;
                        JSAjaxRequest(url, 'DELETE', true, null, '删除成功！', function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    outGrid.store.load();
                                }
                            }
                        });
                    })
                }
            });
        }
    },
    /**
     * 添加产品到白名单
     */
    addWhiteListProduct: function (outGrid, applicationMode) {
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
                        store: Ext.create('CGP.buildercommonresource.store.DiyGroupFontStore', {
                            autoLoad: true,
                            proxy: {
                                type: 'uxrest',
                                url: adminPath + 'api/commonbuilderresourceconfigs/V2/remain/fonts',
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
                                text: i18n.getKey('id'),
                                width: 90,
                                dataIndex: '_id',
                                itemId: 'id',
                                isLike: false,
                            },
                            {
                                text: i18n.getKey('fontFamily'),
                                dataIndex: 'fontFamily',
                                width: 100,
                                itemId: 'fontFamily'
                            },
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
                                fieldLabel: i18n.getKey('productId'),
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
                                store: {
                                    xtype: 'store',
                                    fields: ['value', 'display'],
                                    data: []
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

                        outGrid.store.load();
                    }
                }
            }
        });
        win.show();
    },
    showProductList: function (value) {
        var url = adminPath + 'api/products/list' +
            '?page=1' +
            '&start=0' +
            '&limit=1000' +
            `&filter=[{"name":"includeIds","value":"${JSON.stringify(value)}","type":"number"}]`;
        JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var arr = responseText.data.content;
                    arr = arr.map(function (item) {
                        return {
                            productId: item.id,
                            model: item.model,
                            name: item.name
                        };
                    });
                    var win = Ext.create('Ext.window.Window', {
                        layout: 'fit',
                        title: '产品列表',
                        container: true,
                        modal: true,
                        maxHeigh: 450,
                        width: 600,
                        items: [{
                            xtype: 'grid',
                            columns: [
                                {
                                    xtype: 'rownumberer'
                                },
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
                                }]
                            ,
                            store: {
                                xtype: 'store',
                                fields: ['productId', 'model', 'name'],
                                data: arr,
                                proxy: {
                                    type: 'memory'
                                }
                            }
                        }]
                    });
                    win.show();
                }
            }
        }, true);
    },


});