/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.Loader.syncRequire([
    'CGP.product_pre_code.model.ProductPreCodeModel'
]);
Ext.onReady(function () {
    var productLocalStore = Ext.create('Ext.data.Store', {
        fields: ['productId', 'model', 'name', 'applicationMode'],
        data: [],
        proxy: {
            type: 'memory'
        }
    });
    var filters = {
        header: false,
        items: [
            {
                xtype: 'numberfield',
                name: 'productId',
                isLike: false,
                hideTrigger: true,
                fieldLabel: i18n.getKey('产品编号'),
                itemId: 'productId'
            },
            {
                xtype: 'textfield',
                name: 'model',
                fieldLabel: i18n.getKey('model'),
                itemId: 'model'
            },
            {
                xtype: 'textfield',
                name: 'name',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name',
            },
            {
                xtype: 'hiddenfield',
                name: 'applicationMode',
                isLike: false,
                value: 'Stage',
                fieldLabel: i18n.getKey('applicationMode'),
                itemId: 'applicationMode',
            }
        ]
    };
    var page = Ext.widget({
        xtype: 'uxeditpage',
        i18nblock: i18n.getKey('产品MD5前缀'),
        block: 'product_pre_code',
        gridPage: 'main.html',
        tbarCfg: {
            btnSave: {
                handler: function (btn) {
                    //改变model的url
                    var form = btn.ownerCt.ownerCt;
                    var model = form.getModel()[0]
                    model.proxy.url = adminPath + 'api/attributeValueMD5PreCode';
                    form.form.submitForm({
                        callback: function (data, operation, success) {
                            if (success) {
                                form.ownerCt.toolbar.buttonCreate.enable();
                                form.ownerCt.toolbar.buttonCopy.enable();
                            }
                        }
                    });
                }
            }
        },
        formCfg: {
            model: 'CGP.product_pre_code.model.ProductPreCodeModel',
            layout: {
                type: 'vbox'
            },
            fieldDefaults: {},
            defaults: {
                margin: '5 25',
                width: 350,
            },
            isValidForItems: true,
            useForEach: true,
            items: [
                {
                    xtype: 'hiddenfield',
                    name: '_id',
                    itemId: '_id'
                },
                {
                    xtype: 'hiddenfield',
                    name: 'clazz',
                    itemId: 'clazz',
                    value: 'com.qpp.cgp.domain.product.compatible.AttributeValueMD5PreCode'
                },
                {
                    xtype: 'textfield',
                    name: 'preCode',
                    itemId: 'preCode',
                    allowBlank: false,
                    fieldLabel: 'MD5前缀'
                },
                {
                    xtype: 'combo',
                    name: 'applicationMode',
                    itemId: 'applicationMode',
                    fieldLabel: i18n.getKey('生效环境'),
                    valueField: 'value',
                    displayField: 'display',
                    editable: false,
                    value: 'Stage',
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
                    },
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            var productIdsField = field.ownerCt.getComponent('productIds');
                            productIdsField.searchGridCfg.filterCfg.items[3].value = newValue;
                        }
                    }
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'productIds',
                    itemId: 'productIds',
                    allowBlank: false,
                    isFormField: true,
                    autoScroll: true,
                    maxHeight: 350,
                    width: 850,
                    dataWindowCfg: {
                        width: 950,
                        winTitle: i18n.getKey('添加产品')
                    },
                    fieldLabel: '产品列表',
                    excludeIdType: 'Number',
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                clazz: 'Ext.data.Store',
                                pageSize: 25,
                                autoLoad: true,
                                fields: ['productId', 'name', 'model', 'applicationMode'],
                                proxy: {
                                    type: 'uxrest',
                                    url: adminPath + "api/attributeValueMD5PreCode/not-in-list",
                                    reader: {
                                        type: 'json',
                                        root: 'data.content'
                                    }
                                },
                            },
                        },
                        filterCfg: filters
                    },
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
                            displayInfo: true,
                        },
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
                        ]
                    },
                    diyGetValue: function () {
                        var me = this;
                        var arr = me.getSubmitValue();
                        arr = arr.map(function (item) {
                            return item.productId;
                        });
                        return arr;
                    },
                    diySetValue: function (data) {
                        var me = this;
                        var url = adminPath + 'api/products/list' +
                            '?page=1' +
                            '&start=0' +
                            '&limit=1000' +
                            `&filter=[{"name":"includeIds","value":"${JSON.stringify(data)}","type":"number"}]`;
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
                                    })
                                    me.setSubmitValue(arr);
                                }
                            }
                        });

                    }
                }
            ]
        }
    });
});