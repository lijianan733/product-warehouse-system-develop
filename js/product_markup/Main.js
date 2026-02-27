/*
* Created by nan on 2025/05/1
*/
Ext.Loader.syncRequire([]);
Ext.onReady(function () {
    var taxConfigStore = Ext.create("CGP.product_markup.store.ProductMarkupStore");
    var gridPage = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('产品溢价配置'),
        block: 'product_markup',
        editPage: 'edit.html',
        gridCfg: {
            store: taxConfigStore,
            frame: false,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    width: 150,
                },
                {
                    text: '描述',
                    width: 250,
                    dataIndex: 'description'
                },
                {
                    text: i18n.getKey('溢价策略'),
                    dataIndex: 'type',
                    width: 250,
                    renderer: function (value, metaData, record) {
                        if (value == 'PERCENTAGE') {
                            return '百分比';
                        } else {
                            return '固定值';
                        }
                    }
                },
                {
                    text: i18n.getKey('溢价数值'),
                    dataIndex: 'markupValue',
                    width: 250,
                    renderer: function (value, metaData, record) {
                        var type = record.get('type');
                        if (type == 'PERCENTAGE') {
                            return value + '%';
                        } else {
                            return value;
                        }
                    }
                },
                {
                    text: i18n.getKey('应用状态'),
                    dataIndex: 'applicationMode',
                    width: 250,
                },
                {
                    xtype: "atagcolumn",
                    flex: 1,
                    text: '不溢价产品列表',
                    dataIndex: 'filterProductIds',
                    getDisplayName: function (value, metaData, record) {
                        return `<a class="atag_display">查看</a>`
                    },
                    clickHandler: function (value, metaData, record) {
                        var markupValue = record.get('markupValue');
                        var type = record.get('type');
                        var win = Ext.create('Ext.window.Window', {
                                modal: true,
                                constrain: true,
                                title: '查看不溢价产品',
                                layout: {
                                    type: 'fit',
                                },
                                width: 1200,
                                maxHeight: 800,
                                items: [{
                                    xtype: 'grid',
                                    itemId: 'grid',
                                    store: {
                                        proxy: {
                                            type: 'memory'
                                        },
                                        fields: ['salePrice', 'id', 'model', 'sku', 'type', 'name'],
                                        data: []
                                    },
                                    columns: [
                                        {
                                            text: i18n.getKey('id'),
                                            width: 120,
                                            dataIndex: 'id',
                                        },
                                        {
                                            text: i18n.getKey('config') + i18n.getKey('type'),
                                            dataIndex: 'type',
                                        },

                                        {
                                            xtype: 'auto_bread_word_column',
                                            text: i18n.getKey('name'),
                                            dataIndex: 'name',
                                            width: 200,
                                        },
                                        {
                                            xtype: 'auto_bread_word_column',
                                            text: i18n.getKey('model'),
                                            dataIndex: 'model',
                                            width: 200,
                                        },
                                        {
                                            text: i18n.getKey('salePrice'),
                                            dataIndex: 'salePrice',
                                        },
                                        /*     {
                                                 text: i18n.getKey('溢价后金额'),
                                                 dataIndex: 'salePrice',
                                                 renderer: function (value, metaData, record) {
                                                     if (type == 'PERCENTAGE') {
                                                         var result = value * (1 + (markupValue * 0.01));
                                                         result = result.toFixed(2); // 保留两位小数并四舍五入
                                                         return `<font color="red">${result}</font>`;

                                                     } else if (type == 'FIXED_AMOUNT') {
                                                         var result = value + (markupValue);
                                                         result = result.toFixed(2); // 保留两位小数并四舍五入
                                                         return `<font color="red">${result}</font>`;
                                                     }
                                                 }
                                             },*/
                                        {
                                            xtype: 'auto_bread_word_column',
                                            text: i18n.getKey('sku'),
                                            dataIndex: 'sku',
                                            flex: 1,
                                        },
                                    ],
                                }]
                            })
                        ;
                        win.show(null, function () {
                            var win = this;
                            var grid = win.getComponent('grid');
                            var arr = [];
                            var url = adminPath + 'api/products/list?page=1&start=0&limit=25' +
                                `&filter=[{"name":"includeIds","value":"[${value.toString()}]","type":"number"}]`;
                            JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        arr = responseText.data.content;
                                        grid.store.proxy.data = arr;
                                        grid.store.load();
                                        win.center();
                                    }
                                }
                            });
                        });
                    }
                }
            ]
        },
        filterCfg: {
            layout: {
                type: 'table',
                columns: 4
            },
            items: [
                {
                    name: 'id',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    autoStripChars: true,
                    allowExponential: false,
                    allowDecimals: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    xtype: 'textfield',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description',
                },
                {
                    xtype: 'combobox',
                    fieldLabel: i18n.getKey('应用状态'),
                    name: 'applicationMode',
                    itemId: 'applicationMode',
                    editable: false,
                    displayField: 'display',
                    valueField: 'value',
                    store: {
                        xtype: 'store',
                        fields: ['value', 'display'],
                        data: [
                            {
                                display: 'Stage',
                                value: 'Stage'
                            },
                            {
                                display: 'Production',
                                value: 'Production'
                            },
                        ]
                    }
                },
            ]
        }
    });
});