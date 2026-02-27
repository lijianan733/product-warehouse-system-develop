/**
 * @author xiu
 * @date 2022/9/26
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productweightconfig.view.WeightConfigItem',
    'CGP.product.view.productweightconfig.controller.Controller'
])
Ext.onReady(function () {
        var productClazz;
        var productId = JSGetQueryString('productId');
        var productCostingConfigId = JSGetQueryString('productCostingConfigId');
        var productType = JSGetQueryString('productType');
        if (productType === 'SKU') {
            productClazz = 'com.qpp.cgp.domain.product.SkuProduct'
        } else {
            productClazz = 'com.qpp.cgp.domain.product.ConfigurableProduct'
        }
        var product = {"id": productId, "clazz": productClazz};
        var method = Ext.create('CGP.product.view.productweightconfig.controller.Controller');
        var contentData = JSBuildProductContentData(productId, 'args.context');
        JSAddExtraContextData(contentData, 'args.context');
        var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'contextStore',
            data: contentData
        });
        var param = '&filter=[{"name":"product.id","value":"' + productId + '","type":"number"}]';
        // 获取该产品已存在信息
        var requestData = method.productWeightConfigsRequest('GET', null, null, param);
        var url = adminPath + `api/productweightconfigs`+
            `?page=1&limit=25&filter=[{"name":"includeIds","type": "number","value": "[${productCostingConfigId}]"}]`;
        var data = productCostingConfigId ? method.getQuery(url) :requestData.content;
        var page = Ext.create('Ext.container.Viewport', {
            layout: 'fit'
        });
        var panel = Ext.create('Ext.panel.Panel', {
            name: 'productweightconfig',
            itemId: 'productweightconfig',
            layout: 'column',
            autoScroll: true,
            tbar: [
                {
                    xtype: 'button',
                    itemId: 'button',
                    name: 'button',
                    text: i18n.getKey('new'),
                    iconCls: 'icon_create',
                    menu: {
                        xtype: 'menu',
                        items: [
                            {
                                text: i18n.getKey('weight'),
                                name: 'weight',
                                disabled: false,
                                handler: function (btn) {
                                    method.createWin(btn, panel, product, contentData);
                                }
                            },
                            {
                                text: i18n.getKey('dimension'),
                                name: 'dimension',
                                disabled: false,
                                handler: function (btn) {
                                    method.createWin(btn, panel, product, contentData);
                                }
                            },
                        ]
                    },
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
                                    setData = controller.getWeightConfigsData(),
                                    priceConfigsId = setData['_id'];

                                controller.createExecuteCondition(params, setData, function (value, win) {
                                    const url = adminPath + `api/subcomponentproductweightconfigs/${priceConfigsId}/condition`;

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
                                    priceConfigsData = controller.getWeightConfigsData(),
                                    url = adminPath + `api/subcomponentproductweightconfigs/${priceConfigsData['_id']}/enable`,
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
            defaults: {
                margin: 20
            },
            /**
             * 给工具栏按钮禁用的规则
             * @param panel 所在位置
             * @param newValue 获取值
             * @param state 状态  add or remove
             */
            setTbarDisabled: function (panel, newValue, state) {
                var type = newValue.itemId;
                var panelItems = panel.items.items;
                // 获取panel下顶层工具栏
                var tools = panel.getDockedItems('toolbar[dock="top"]')[0];
                var button = tools.getComponent('button');
                var menuItem = button.menu.items.items;
                var weight = menuItem[0];
                var dimension = menuItem[1];
                var isTabDisabled = false;
                switch (state) {
                    case 'add':
                        isTabDisabled = true;
                        if (panelItems.length === 2) {
                            button.setDisabled(isTabDisabled);
                        }
                        break;
                    case 'remove':
                        button.setDisabled(isTabDisabled);
                        break;
                }

                switch (type) {
                    case 'weight':
                        weight.setDisabled(isTabDisabled);
                        break;
                    case 'dimension':
                        dimension.setDisabled(isTabDisabled);
                        break;
                }
            },
            listeners: {
                add: function (panel, newValue) {
                    var me = this;
                    me.setTbarDisabled(panel, newValue, 'add');
                },
                remove: function (panel, oldValue) {
                    var me = this;
                    me.setTbarDisabled(panel, oldValue, 'remove');
                }
            },
        });
        // 将已存在信息遍历渲染至panel上
        data.forEach(item => {
            if (item) {
                method.createWeightConfigItem(item, product, item['type'], panel, contentData);
            }
        });
        page.add(panel);
    }
)