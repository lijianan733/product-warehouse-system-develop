/*
* Created by nan on 2025/05/1
*/
Ext.Loader.syncRequire([]);
Ext.onReady(function () {
    var taxConfigStore = Ext.create("CGP.product_design_markup.store.ProductDesignMarkupStore");
    var gridPage = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('产品Design溢价配置'),
        block: 'product_design_markup',
        editPage: 'edit.html',
        gridCfg: {
            store: taxConfigStore,
            frame: false,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('溢价产品'),
                    dataIndex: 'product',
                    width: 250,
                    getDisplayName: function (value, metaData, record) {
                        var arr = [
                            {
                                title: i18n.getKey('id'),
                                value: `<a class="atag_display">${value.id}</a>`
                            },
                            {
                                title: i18n.getKey('mode'),
                                value: i18n.getKey(value.mode)
                            },
                            {
                                title: i18n.getKey('name'),
                                value: value.name
                            },

                            {
                                title: i18n.getKey('model'),
                                value: value.model
                            },
                        ];
                        return JSCreateHTMLTable(arr);

                    },
                    clickHandler: function (value, metaData, record) {
                        var id = value.id;
                        JSOpen({
                            id: 'productpage',
                            url: path + 'partials/product/product.html?id=' + id,
                            title: i18n.getKey('product'),
                            refresh: true
                        });
                    }
                },

                {
                    text: i18n.getKey('溢价策略'),
                    dataIndex: 'percent',
                    renderer: function (value, metaData, record) {
                        if (value == true) {
                            return '百分比';
                        } else {
                            return '固定值';
                        }
                    }
                },
                {
                    text: i18n.getKey('溢价数值'),
                    dataIndex: 'value',
                    renderer: function (value, metaData, record) {
                        var percent = record.get('percent');
                        if (percent == true) {
                            return value + '%'
                        } else {
                            return value;
                        }

                    }
                },
                {
                    text: i18n.getKey('设计方式'),
                    dataIndex: 'designMethod',
                    renderer: function (value, metaData, record) {
                        if (value == 'RANDOM') {
                            return '随机卡设计';
                        } else if (value == 'FIX') {
                            return '固定设计';

                        }
                    }
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    flex: 1,
                },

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
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('设计方式'),
                    itemId: 'designMethod',
                    name: 'designMethod',
                    editable: false,
                    displayField: 'display',
                    valueField: 'value',
                    store: {
                        xtype: 'store',
                        fields: ['value', 'display'],
                        data: [
                            {
                                display: '随机',
                                value: 'RANDOM'
                            },
                            {
                                display: '固定',
                                value: 'FIX'
                            },
                        ]
                    },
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