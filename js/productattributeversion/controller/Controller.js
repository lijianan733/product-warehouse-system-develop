Ext.define("CGP.productattributeversion.controller.Controller", {
    //创建版本和添加对应的属性
    createVersion: function (data, productId) {
        //创建配置版本
        JSSetLoading(true);
        setTimeout(function () {
            var url = adminPath + 'api/versionProductAttributes';
            var jsonData = data;
            var attributeVersionId = null;
            var requireSuccess = true;
            JSAjaxRequest(url, 'POST', false, jsonData, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    attributeVersionId = responseText.data._id;
                } else {
                    requireSuccess = false;
                }
            }, false);
            //添加对应属性
            if ((data.skuAttribute.length > 0 || data.notSkuAttribute.length > 0) && attributeVersionId) {
                var url2 = adminPath + 'api/products/configurable/' + productId + '/skuAttributes?attributeVersionId=' + attributeVersionId;
                var jsonData2 = {
                    attributeDefaultValues: []
                };
                data.skuAttribute.map(function (item) {
                    jsonData2.attributeDefaultValues.push(item);
                });
                data.notSkuAttribute.map(function (item) {
                    jsonData2.attributeDefaultValues.push(item);
                });
                JSAjaxRequestForAttributeVersion(url2, 'POST', false, jsonData2, null, function (require, success, response) {
                    if (success == false) {
                        requireSuccess = false;
                    }
                }, false);
            }
            if (requireSuccess == true) {
                //跳转到对应的编辑页
                JSOpen({
                    id: 'productattributeversion_edit',
                    url: path + 'partials/productattributeversion/edit.html' +
                        '?id=' + attributeVersionId +
                        '&productId=' + productId +
                        '&attributeVersionId=' + attributeVersionId,
                    title: i18n.getKey('edit') + '_' + i18n.getKey('属性版本') + '(' + attributeVersionId + ')',
                    refresh: true
                });
            }
            JSSetLoading(false);
        }, 100);
    },
    modifyVersion: function (data, productId) {

    },
    /**
     *
     * @param productId
     */
    getProductInfo: function (productId) {
        var productInfo = {};
        var url = adminPath + 'api/products/' + productId
        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                productInfo = responseText.data;
            }
        });
        return productInfo
    },
    //修改
    editQuery: function (url, jsonData, isEdit, attributeVersionId) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true, attributeVersionId);
        return data
    },

    //查询
    getQuery: function (url, attributeVersionId) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, attributeVersionId);
        return data;
    },

    //删除
    deleteQuery: function (url, callBack) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack()
                }
            }
        }, true)
    },

    //获取url
    getUrl: function (author, params) {
        const id = params?.id;
        var urlGather = {
            mainUrl: 'api/colors',
            addPart: 'addPart',
            deletePart: 'deletePart',
            selectPart: 'selectPart' + id,
            deletePartGrid: 'deletePartGrid' + id
        }
        return adminPath + urlGather[author];
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, hideMsg,) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, {
            timeout: 600000,
        });
    },

    // 过滤属性版本的get请求
    getAttributeVersionQuery: function (url, attributeVersionId) {
        var data = [];

        JSAjaxRequestForAttributeVersion(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, attributeVersionId);
        return data;
    },

    // 过滤属性版本的edit请求
    asyncEditAttributeVersionQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
    },

    // 过滤属性版本的edit请求
    editAttributeVersionQuery: function (url, jsonData, isEdit, attributeVersionId) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequestForAttributeVersion(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true, attributeVersionId);
        return data
    },

    createCostConfig: function (params) {
        var {productClazz, productType, productId, attributeVersionId} = params,
            controller = this,
            url = adminPath + 'api/productcontingconfigs',
            data = {
                "clazz": "com.qpp.cgp.domain.pricing.cost.ProductCostingConfig",
                "productId": productId,
                "strategies": [],
                "filter": {
                    "type": "JavaScript",
                    "expression": "function expression(p) { var result=0;  return result;}"
                }
            },
            costConfig = controller.editAttributeVersionQuery(url, data, false, attributeVersionId);
        return costConfig;
    },

    editCostPartConfig: function (params, costConfig, strategyData, callFn) {
        var {productClazz, productType, productId, attributeVersionId} = params,
            controller = this,
            url = adminPath + 'api/productcontingconfigs/' + costConfig['_id'];

        costConfig['newStrategy'] = strategyData;

        controller.asyncEditAttributeVersionQuery(url, costConfig, true, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                callFn(responseText);
            }
        }, null, attributeVersionId)

    },

    createCostPartConfig: function (params) {
        var {productClazz, productType, productId, attributeVersionId} = params,
            controller = this,
            filter = [{"name": "productId", "type": "string", "value": productId}];


        if (attributeVersionId) {
            filter.push(
                {"value": attributeVersionId, "type": "number", "name": "versionedAttribute._id"}
            )
        }

        var getUrl = adminPath + 'api/productcontingconfigs' + '?page=1&limit=25&start=0&filter=' + Ext.JSON.encode(filter),
            costConfig = controller.getAttributeVersionQuery(getUrl)[0],
            newStrategy = costConfig?.newStrategy;

        if (!costConfig) {
            costConfig = controller.createCostConfig(params);
            newStrategy = costConfig?.newStrategy;
        }

        if (newStrategy) {
            // 获取策略信息Id
            const priceConfigId = costConfig?.newStrategy?._id;

            JSOpen({
                id: 'productCostingStrategy',
                url: path + "partials/productpartprice/main.html" +
                    "?productId=" + productId +
                    "&priceConfigId=" + priceConfigId +
                    '&attributeVersionId=' + attributeVersionId,
                title: i18n.getKey('产品part成本配置'),
                refresh: true
            })
        } else {
            Ext.create('Ext.window.Window', {
                itemId: "descriptionDto",
                title: i18n.getKey('创建成本part策略'),
                width: 400,
                layout: 'fit',
                modal: true,
                constrain: true,
                items: [
                    {
                        xtype: 'form',
                        itemId: 'form',
                        layout: 'hbox',
                        items: [
                            {
                                xtype: 'combo',
                                itemId: 'currency',
                                name: 'currency',
                                fieldLabel: i18n.getKey('货币'),
                                margin: '5 25 5 25',
                                editable: false,
                                store: Ext.create('CGP.currency.store.Currency', {
                                    params: {
                                        filter: Ext.JSON.encode([{
                                            name: 'website.id',
                                            type: 'number',
                                            value: 11
                                        }])
                                    }
                                }),
                                displayField: 'title',
                                valueField: 'code',
                                allowBlank: false,
                                value: 'USD'
                            },
                        ]
                    },
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt,
                                form = win.getComponent('form'),
                                value = form.getValues(),
                                newValue = {
                                    currency: value['currency'],
                                    clazz: 'com.qpp.cgp.domain.pricing.newconfig.PriceConfigByAttrWithPart'
                                },
                                url = adminPath + 'api/productPriceConfigStrategys',
                                // 生成策略
                                strategyData = controller.editAttributeVersionQuery(url, newValue, false, attributeVersionId)

                            // 将策略挂入配置内
                            controller.editCostPartConfig(params, costConfig, strategyData, function (costPartConfig) {
                                JSOpen({
                                    id: 'productCostingStrategy',
                                    url: path + "partials/productpartprice/main.html" +
                                        "?productId=" + productId +
                                        "&priceConfigId=" + costPartConfig?.data?.newStrategy?._id +
                                        '&attributeVersionId=' + attributeVersionId,
                                    title: i18n.getKey('产品part成本配置'),
                                    refresh: true
                                })

                                win.close();
                            });
                        }
                    }
                }
            }).show()
        }
    },

    // 创建计价part配置
    createPricePartConfig: function (params, type) {
        var {productClazz, productType, productId, attributeVersionId} = params,
            controller = this,
            // 获取计价配置
            getUrl = adminPath + 'api/newProductPriceConfigs/product/' + productId + '/' + attributeVersionId,
            newProductPriceConfigs = controller.getAttributeVersionQuery(getUrl, attributeVersionId);

        // 判断是否已存在计价配置
        if (Ext.isEmpty(newProductPriceConfigs)) {
            Ext.create('Ext.window.Window', {
                itemId: "descriptionDto",
                title: i18n.getKey('创建计价策略'),
                width: 400,
                layout: 'fit',
                modal: true,
                constrain: true,
                items: [
                    {
                        xtype: 'form',
                        itemId: 'form',
                        layout: 'hbox',
                        items: [
                            {
                                xtype: 'combo',
                                itemId: 'currency',
                                name: 'currency',
                                fieldLabel: i18n.getKey('货币'),
                                margin: '5 25 5 25',
                                editable: false,
                                store: Ext.create('CGP.currency.store.Currency', {
                                    params: {
                                        filter: Ext.JSON.encode([{
                                            name: 'website.id',
                                            type: 'number',
                                            value: 11
                                        }])
                                    }
                                }),
                                displayField: 'title',
                                valueField: 'code',
                                allowBlank: false,
                                value: 'USD'
                            },
                        ]
                    },
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt,
                                form = win.getComponent('form'),
                                value = form.getValues(),
                                newValue = {
                                    currency: value['currency'],
                                    clazz: 'com.qpp.cgp.domain.pricing.newconfig.PriceConfigByAttrWithPart'
                                },
                                url = adminPath + 'api/productPriceConfigStrategys',
                                // 生成策略
                                strategyData = controller.editAttributeVersionQuery(url, newValue, false, attributeVersionId)

                            const {
                                _id,
                                clazz,
                                currency
                            } = strategyData;

                            // 组合配置所需信息
                            const priceConfigUrl = adminPath + 'api/newProductPriceConfigs',
                                priceConfigData = {
                                    product: {
                                        id: productId,
                                        type: productType,
                                        clazz: productClazz
                                    },
                                    priceConfigStrategy: {
                                        _id: _id,
                                        clazz: clazz,
                                    },
                                    clazz: "com.qpp.cgp.domain.pricing.newconfig.NewProductPriceConfig"
                                }

                            // 生成配置
                            controller.asyncEditAttributeVersionQuery(priceConfigUrl, priceConfigData, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        JSOpen({
                                            id: 'productCostingStrategy',
                                            url: path + "partials/productpartprice/main.html" +
                                                "?productId=" + productId +
                                                "&priceConfigId=" + _id +
                                                '&attributeVersionId=' + attributeVersionId,
                                            title: i18n.getKey('产品part计价配置'),
                                            refresh: true
                                        })
                                        win.close();
                                    }
                                }
                            }, null, attributeVersionId)
                        }
                    }
                }
            }).show()
        } else {
            // 获取策略信息Id
            const priceConfigId = newProductPriceConfigs?.priceConfigStrategy?._id;

            JSOpen({
                id: 'productCostingStrategy',
                url: path + "partials/productpartprice/main.html" +
                    "?productId=" + productId +
                    "&priceConfigId=" + priceConfigId +
                    '&attributeVersionId=' + attributeVersionId,
                title: i18n.getKey('产品part计价配置'),
                refresh: true
            })
        }
    },

    //创建计重策略
    createWeightPartConfig: function (params) {
        var {productClazz, productType, productId, attributeVersionId} = params,
            controller = this,
            // 获取计重配置
            getUrl = adminPath + 'api/newproductweightconfigs/product/' + productId + '/' + attributeVersionId,
            newProductPriceConfigs = controller.getAttributeVersionQuery(getUrl, attributeVersionId);

        // 判断是否已存在计重配置
        if (Ext.isEmpty(newProductPriceConfigs)) {
            Ext.create('Ext.window.Window', {
                itemId: "descriptionDto",
                title: i18n.getKey('创建计重策略'),
                width: 400,
                layout: 'fit',
                modal: true,
                constrain: true,
                items: [
                    {
                        xtype: 'form',
                        itemId: 'form',
                        layout: 'vbox',
                        items: [
                            {
                                xtype: 'combo',
                                itemId: 'type',
                                name: 'type',
                                fieldLabel: i18n.getKey('计重方式'),
                                margin: '5 25 5 25',
                                editable: false,
                                store: {
                                    fields: [
                                        {
                                            name: 'key',
                                            type: 'string'
                                        },
                                        {
                                            name: 'value',
                                            type: 'string'
                                        },
                                    ],
                                    data: [
                                        {
                                            key: 'weight',
                                            value: '重量'
                                        },
                                        {
                                            key: 'dimension',
                                            value: '体积重'
                                        }
                                    ]
                                },
                                displayField: 'value',
                                valueField: 'key',
                                allowBlank: false,
                                value: 'weight'
                            },
                            {
                                xtype: 'combo',
                                itemId: 'mode',
                                name: 'mode',
                                fieldLabel: i18n.getKey('计重结果'),
                                margin: '5 25 5 25',
                                editable: false,
                                store: {
                                    fields: [
                                        {
                                            name: 'key',
                                            type: 'string'
                                        },
                                        {
                                            name: 'value',
                                            type: 'string'
                                        },
                                    ],
                                    data: [
                                        {
                                            key: 'single',
                                            value: '单个产品重量'
                                        },
                                        {
                                            key: 'total',
                                            value: '订单项总重量'
                                        }
                                    ]
                                },
                                displayField: 'value',
                                valueField: 'key',
                                allowBlank: false,
                                value: 'total'
                            }
                        ]
                    },
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt,
                                form = win.getComponent('form'),
                                value = form.getValues(),
                                {type, mode} = value,
                                newValue = {
                                    name: 'test',
                                    clazz:'com.qpp.cgp.domain.pricing.newconfig.NumberConfigByAttrWithPart'
                                },
                                url = adminPath + 'api/numberConfigByAttrWithPart',
                                // 生成策略
                                strategyData = controller.editAttributeVersionQuery(url, newValue, false, attributeVersionId)

                            const {
                                _id,
                                clazz,
                                name
                            } = strategyData;

                            // 组合配置所需信息
                            const weightConfigUrl = adminPath + 'api/newproductweightconfigs',
                                weightConfigData = {
                                    type: type,
                                    mode: mode,
                                    product: {
                                        id: productId,
                                        type: productType,
                                        clazz: productClazz
                                    },
                                    description: '',
                                    value: {
                                        _id: _id,
                                        clazz: clazz,
                                    },
                                    clazz: "com.qpp.cgp.domain.product.newconfig.v2.NewProductWeightConfig"
                                }

                            attributeVersionId && (weightConfigData['versionedAttribute'] = {
                                id: attributeVersionId,
                                clazz: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute'
                            })

                            // 生成配置
                            controller.asyncEditAttributeVersionQuery(weightConfigUrl, weightConfigData, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        JSOpen({
                                            id: 'productWeightStrategy',
                                            url: path + "partials/productpartweight/main.html" +
                                                "?productId=" + productId +
                                                "&priceConfigId=" + _id +
                                                '&attributeVersionId=' + attributeVersionId,
                                            title: i18n.getKey('产品part计重配置'),
                                            refresh: true
                                        })
                                        win.close();
                                    }
                                }
                            }, null, attributeVersionId)
                        }
                    }
                }
            }).show()
        } else {
            // 获取策略信息Id
            const weightConfigId = newProductPriceConfigs?.value?._id;

            JSOpen({
                id: 'productWeightStrategy',
                url: path + "partials/productpartweight/main.html" +
                    "?productId=" + productId +
                    "&priceConfigId=" + weightConfigId +
                    '&attributeVersionId=' + attributeVersionId,
                title: i18n.getKey('产品part计重配置'),
                refresh: true
            })
        }
    },
});