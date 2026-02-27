Ext.define('CGP.product.view.pricingStrategyv2.view.ProductPricingStrategy', {
    extend: 'Ext.ux.form.GridField',
    itemId: 'productStrategyGrid',
    isLock: false,
    fieldStyle: {
        //displayField默认会往下移4px
        marginTop: '-4px'
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.product.view.pricingStrategyv2.controller.PricingStrategy');
        me.store = Ext.create("CGP.product.view.pricingStrategyv2.store.LocalPricingStrategy");
        me.store.sort([
            {
                property: 'index',
                direction: 'ASC'
            }]);
        me.gridConfig = {
            editAction: false,
            deleteAction: false,
            multiSelect: false,
            pagingBar: false,
            store: me.store,
            width: '100%',
            defaults: {
                minWidth: 180
            },
            tbar: [
                {
                    xtype: 'button',
                    text: i18n.getKey('create') + i18n.getKey('strategy'),
                    iconCls: 'icon_create',
                    disabled: me.isLock,
                    handler: function () {
                        controller.strategyTypeWindow(me.tabPanel, null, me.productId);
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('refresh'),
                    iconCls: 'icon_refresh',
                    handler: function (btn) {
                        var productPricingConfigStore = Ext.data.StoreManager.lookup('productPricingConfigStore');
                        productPricingConfigStore.load();
                    }
                },
                {
                    xtype: 'fieldcontainer',
                    name: 'fieldcontainer',
                    itemId: 'fieldcontainer',
                    layout: 'hbox',
                    hidden: JSGetQueryString('isCopyStrategy') !== 'true',
                    items: [
                        {
                            xtype: 'button',
                            text: '执行条件',
                            width: 80,
                            margin: '5 0 5 0',
                            iconCls: 'icon_config',
                            ui: 'default-toolbar-small',
                            tooltip: '判断子产品价格是否合并到主产品中',
                            handler: function () {
                                const controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                    {productId, priceConfigId, attributeVersionId, materialPath} = controller,
                                    params = {
                                        productId: JSGetQueryString('parentProductId'),
                                        materialPath: materialPath
                                    },
                                    isPrice = JSGetQueryString('clazz') === 'com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig',
                                    setData = controller.getPriceConfigsData(isPrice ? 'subCompentPriceConfigs' : 'subcompentcostingconfigs'),
                                    priceConfigsId = setData['_id'];

                                controller.createExecuteCondition(params, setData, function (value, win) {
                                    const clazz = JSGetQueryString('clazz'),
                                        urlPrefixGather = {
                                            'com.qpp.cgp.domain.pricing.cost.ProductCostingConfig': 'subcompentcostingconfigs',
                                            'com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig': 'subCompentPriceConfigs',
                                        },
                                        urlPrefix = urlPrefixGather[clazz],
                                        url = adminPath + `api/${urlPrefix}/${priceConfigsId}/condition`;

                                    controller.asyncEditQuery(url, value, false, function (require, success, response) {
                                        if (success) {
                                            var responseText = Ext.JSON.decode(response.responseText);
                                            if (responseText.success) {
                                                win.close();
                                            }
                                        }
                                    })
                                });
                            },
                        },
                        {
                            xtype: 'displayfield',
                            fieldLabel: '是否启用',
                            margin: '5 0 5 20',
                            labelWidth: 60,
                        },
                        {
                            xtype: 'togglebutton',
                            itemId: 'isEnabled',
                            value: JSGetQueryString('enable') === 'true',
                            text: '',
                            handler: function (btn) {
                                var tools = btn.ownerCt,
                                    value = btn.getValue(),
                                    controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                    isPrice = JSGetQueryString('clazz') === 'com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig',
                                    priceConfigsType = isPrice ? 'subCompentPriceConfigs' : 'subcompentcostingconfigs',
                                    priceConfigsData = controller.getPriceConfigsData(priceConfigsType),
                                    url = adminPath + `api/${priceConfigsType}/${priceConfigsData['_id']}/enable`,
                                    result = {enable: value};

                                controller.asyncEditQuery(url, result, false, function (require, success, response) {
                                    if (success) {
                                        var responseText = Ext.JSON.decode(response.responseText);
                                        if (responseText.success) {
                                            const data = responseText.data;
                                            console.log(data)
                                        }
                                    }
                                }, true)
                            },
                        },

                    ],
                }
            ],
            columns: [
                {
                    text: i18n.getKey('seqNo'),
                    xtype: 'rownumberer',
                    width: 50,
                    align: 'center',
                    //hidden:true,
                    sortable: false
                },
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    text: i18n.getKey('operation'),
                    dataIndex: '_id',
                    width: 90,
                    sortable: false,
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_copy icon_margin',
                            itemId: 'actionCopy',
                            tooltip: 'Copy',
                            margin: '0 5',
                            disabled: me.isLock,
                            handler: function (view, rowIndex, colIndex) {
                                Ext.Msg.confirm(i18n.getKey('info'), i18n.getKey('确定复制该条配置？'), function (select) {
                                    if (select == 'yes') {
                                        var store = view.getStore();
                                        var record = store.getAt(rowIndex);
                                        var grid = view.ownerCt;
                                        var tab = grid.gridField.ownerCt;
                                        var url = tab.url;
                                        controller.copyStrategy(record.getId(), url, grid, tab);
                                    }
                                });
                            }
                        },
                        {
                            itemId: 'actionedit',
                            margin: '0 5',
                            iconCls: me.isLock ? 'icon_query' : 'icon_edit icon_margin',
                            tooltip: me.isLock ? i18n.getKey('check') : 'Edit',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                var record = store.getAt(rowIndex);
                                controller.openStrategyWindow(me.tabPanel, record.getId(), me.productId);
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            disabled: me.isLock,
                            handler: function (view, rowIndex, colIndex) {
                                Ext.Msg.confirm(i18n.getKey('info'), i18n.getKey('deleteConfirm'), function (select) {
                                    if (select == 'yes') {
                                        var store = view.getStore();
                                        store.removeAt(rowIndex);
                                        if (store.count() == 0) {
                                            //为0时删除整个计价配置
                                            var recordId = me.ownerCt.productPricingConfig.getId();
                                            if (recordId) {
                                                var url = CGP.product.view.pricingStrategyv2.config.Config[me.ownerCt.clazz].url + '/' + recordId;
                                                controller.delete(url, me.ownerCt);
                                            }
                                            return false;
                                        } else {
                                            var configModel = me.ownerCt.productPricingConfig;
                                            configModel.set('strategies', me.getSubmitValue());
                                            controller.saveConfig(configModel.data, me, true, me.pricingConfigUrl);
                                        }
                                    }
                                });
                            }
                        },
                    ]
                },
                {
                    text: i18n.getKey('id'),
                    sortable: false,
                    dataIndex: '_id'
                },
                {
                    text: i18n.getKey('strategy') + i18n.getKey('type'),
                    dataIndex: 'strategyType',
                    sortable: false,
                    width: 120,
                    renderer: function (value, mateData, record) {
                        var type = value || record.raw.setting.clazz;
                        var result = '';
                        switch (type) {
                            case "com.qpp.cgp.domain.pricing.configuration.SimpleQtyTablePricingSetting":
                                result = i18n.getKey('simple') + i18n.getKey('strategy');
                                break;
                            case "com.qpp.cgp.domain.pricing.configuration.AdditionQtyTablePricingSetting":
                                result = i18n.getKey('addition') + i18n.getKey('strategy');
                                break;
                            case "com.qpp.cgp.domain.pricing.configuration.MathExpressionPricingSetting":
                                result = i18n.getKey('expression') + i18n.getKey('strategy');
                                break;
                        }
                        return result;
                    }
                },
                {
                    text: i18n.getKey('currency'),
                    sortable: false,
                    dataIndex: 'currency',
                    width: 80,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip ="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('description'),
                    sortable: false,
                    dataIndex: 'description',
                    width: 250,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip ="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('default') + i18n.getKey('strategy'),
                    sortable: false,
                    itemId: 'isDefault',
                    dataIndex: 'isDefault',
                    width: 150,
                    minWidth: 105,
                    tdCls: 'vertical-middle',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value) {
                            return "<div class = 'address-relativeCls'><span>" + i18n.getKey('default') + i18n.getKey('strategy') + "</span></div>"
                        } else {
                            return {
                                xtype: 'button',
                                text: i18n.getKey('set') + i18n.getKey('default') + i18n.getKey('strategy'),
                                disabled: me.isLock,
                                handler: function (button) {
                                    controller.setDefaultStrategy(record.get('_id'), me, me.pricingConfigUrl);
                                }
                            };
                        }

                    }
                },
                {
                    xtype: 'componentcolumn',
                    text: i18n.getKey('executeCondition'),
                    dataIndex: 'filterSetting',
                    flex: 1,
                    renderer: function (value, metadata, record, rowIndex) {
                        var conditionText = i18n.getKey('add');
                        if (value) {
                            conditionText = i18n.getKey('compile');
                        }
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" id="condition_' + rowIndex + '" style="color: blue">' + conditionText + '</a>',
                            listeners: {
                                render: function (display) {
                                    var clickElement = document.getElementById("condition_" + rowIndex);
                                    clickElement.addEventListener('click', function () {
                                        var psId = record.data._id;
                                        controller.conditionWind(me.productId, record.data, me.ownerCt, psId, me.pricingConfigUrl);
                                    }, false);

                                }
                            }
                        }

                    }
                }
            ]
        };
        me.callParent(arguments);
    },
    refreshData: function (data) {
        var me = this;
        me.setLoading(true);
        me.updateLayout();
        setTimeout(function () {
            me.setSubmitValue(data);
            me.setLoading(false);
        }, 100);
        //store.loadData(data);
    }
});
