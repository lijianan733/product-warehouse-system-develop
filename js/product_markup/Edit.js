/*
* Created by nan on 2025/05/1
*/
Ext.Loader.syncRequire([
    'CGP.product_markup.model.ProductMarkupModel',
    'CGP.qpmn_tax.view.CountryGridField',
    'CGP.product_location.view.ProductLocationSelector',
    'CGP.common.store.ProductStore'
]);
Ext.onReady(function () {
    var productLocalStore = Ext.create('Ext.data.Store', {
        proxy: {
            type: 'memory'
        },
        fields: ['salePrice', 'id', 'model', 'sku', 'type', 'name'],
        data: []
    });
    var strategy = 0;
    var markupValue = 0;
    var editPage = Ext.create('Ext.ux.ui.EditPage', {
        block: 'product_markup',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.product_markup.model.ProductMarkupModel',
            fieldDefaults: {
                allowBlank: false,
            },
            layout: {
                type: 'vbox'
            },
            items: [
                {
                    xtype: 'hiddenfield',
                    name: '_id',
                    fieldLabel: i18n.getKey('_id'),
                    itemId: '_id',
                },
                {
                    xtype: 'hiddenfield',
                    name: 'clazz',
                    fieldLabel: i18n.getKey('clazz'),
                    itemId: 'clazz',
                    value: 'com.qpp.cgp.domain.pricing.markup.ProductMarkupConfig'
                },
                {
                    xtype: 'textarea',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description',
                    allowBlank: true,
                },
                {
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('溢价策略'),
                    itemId: 'type',
                    name: 'type',
                    editable: false,
                    displayField: 'display',
                    valueField: 'value',
                    value: 'PERCENTAGE',
                    store: {
                        fields: ['value', 'display'],
                        data: [
                            {
                                display: '百分比',
                                value: 'PERCENTAGE'
                            },
                            {
                                display: '固定值',
                                value: 'FIXED_AMOUNT'
                            },
                        ]
                    },
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            strategy = newValue;
                            productLocalStore.reload();
                        }
                    }
                },
                {
                    xtype: 'numberfield',
                    fieldLabel: i18n.getKey('溢价数值'),
                    name: 'markupValue',
                    itemId: 'markupValue',
                    allowDecimals: true,
                    decimalPrecision: 2,
                    // minValue: 0,
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            markupValue = newValue;
                            JSSetLoading(true);
                            setTimeout(function () {
                                productLocalStore.reload();
                                JSSetLoading(false);
                            }, 500);
                        }
                    }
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
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'filterProductIds',
                    itemId: 'filterProductIds',
                    isFormField: true,
                    autoScroll: true,
                    allowBlank: true,
                    maxHeight: 800,
                    width: 1200,
                    fieldLabel: '不溢价产品列表',
                    dataWindowCfg: {
                        width: 950,
                        winTitle: i18n.getKey('产品')
                    },
                    excludeIdType: 'Number',
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                clazz: 'CGP.common.store.ProductStore'
                            },
                        },
                        filterCfg: {
                            header: false,
                            items: [
                                {
                                    xtype: 'numberfield',
                                    name: '_id',
                                    itemId: 'id',
                                    isLike: false,
                                    hideTrigger: true,
                                    fieldLabel: i18n.getKey('id'),
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'description',
                                    fieldLabel: i18n.getKey('description'),
                                    itemId: 'description'
                                },
                            ]
                        }
                    },
                    store: productLocalStore,
                    gridConfig: {
                        width: 545,
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: productLocalStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: productLocalStore,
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
                        /*    {
                                text: i18n.getKey('溢价后金额'),
                                dataIndex: 'salePrice',
                                renderer: function (value, metaData, record) {
                                    if (strategy == 'PERCENTAGE') {
                                        var result = value * (1 + (markupValue * 0.01));
                                        result = result.toFixed(2); // 保留两位小数并四舍五入
                                        return `<font color="red">${result}</font>`;
                                    } else if (strategy == 'FIXED_AMOUNT') {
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
                        ]
                    },
                    diySetValue: function (data) {
                        var me = this;
                        var arr = [];
                        me.store.proxy.data = [];
                        var url = adminPath + 'api/products/list?page=1&start=0&limit=25' +
                            `&filter=[{"name":"includeIds","value":"[${data.toString()}]","type":"number"}]`;
                        JSAjaxRequest(url, "GET", false, null, null, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    arr = responseText.data.content;
                                }
                            }
                        });
                        me.store.proxy.data = arr;
                        me.store.load();
                    },
                    diyGetValue: function () {
                        var arr = [];
                        var me = this;
                        var data = me.getSubmitValue();
                        data.map(function (item) {
                            arr.push(item.id);
                        });
                        return arr;
                    }
                }
            ]
        }
    });
});