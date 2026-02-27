/**
 * @Description:操作相关的按钮
 * @author nan
 * @date 2023/8/28
 */
Ext.Loader.syncRequire([
    'CGP.product.controller',
    'CGP.productpartprice.controller.Controller'
])
Ext.define("CGP.productattributeversion.view.OperatorButton", {
    extend: 'Ext.button.Button',
    alias: 'widget.operator_button',
    ui: 'default-toolbar-small',
    text: i18n.getKey('options'),
    width: '100%',
    flex: 1,
    height: 26,
    productInfo: null,
    attributeVersionId: null,
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.product.controller'),
            productId = me.productInfo.id,
            attributeVersionId = me.attributeVersionId,
            configurableProductId = me.productInfo['configurableProductId'],
            productType = me.productInfo['type'],
            isSku = productType === 'SKU',
            clazz = 'com.qpp.cgp.domain.product.' + (productType === 'SKU' ? 'SkuProduct' : 'ConfigurableProduct'),
            isSpecialSku = isSku && Ext.isEmpty(configurableProductId),//是sku且没有父可配置产品
            isGeneralSku = isSku && !Ext.isEmpty(configurableProductId);//是sku且有父可配置产品
        me.menu = [
            {
                text: i18n.getKey('产品配置'),
                handler: function () {
                    var controller = Ext.create('CGP.product.controller');
                    controller.productConfig(productId, productType, configurableProductId, me.attributeVersionId);
                }
            },
            {
                text: i18n.getKey('修改状态'),
                hidden: me.attributeStatus === 'RELEASE',
                handler: function () {
                    Ext.create('CGP.productattributeversion.view.ModifyAttrVersionStatus', {
                        attributeVersionId: attributeVersionId,
                        productId: productId,
                        currentStatus: me.attributeStatus,
                        attributeVersionStore: me.attributeVersionStore
                    }).show();
                }
            },
            {
                text: i18n.getKey('属性管理'),
                disabled: isSku,
                handler: function () {
                    JSOpen({
                        id: 'manageAttribute',
                        url: path + 'partials/productattributeversion/manageattribute.html' +
                            '?id=' + me.attributeVersionId +
                            '&productId=' + productId +
                            '&isSku=' + isSku +
                            '&isSpecialSku=' + isSpecialSku +
                            '&attributeVersionId=' + me.attributeVersionId,
                        title: i18n.getKey('产品属性管理'),
                        refresh: true
                    })
                }
            },
            {
                //报关要素
                text: i18n.getKey('customsElements'),
                handler: function () {
                    controller.customsElement(productId, productType, configurableProductId, me.attributeVersionId);
                }
            },
            {
                text: i18n.getKey('导出产品属性'),
                disabled: isGeneralSku,
                handler: function () {
                    var fileUrl = adminPath + 'api/products/' + productId + '/skuAttributes/excel' +
                        '?access_token=' + Ext.util.Cookies.get('token') +
                        '&versionedAttributeId=' + me.attributeVersionId;
                    JSDownload(fileUrl, 'Sku属性');
                }
            },
            {
                text: i18n.getKey('验证产品属性配置表单'),
                handler: function () {
                    JSOpen({
                        id: 'CGPPlaceOrderpageForAttrVersion',
                        url: path + "partials/product/VerifyProductAttributeConfigByAttrVersion.html" +
                            "?productId=" + productId + '&access_token=' + Ext.util.Cookies.get('token') + '&attrVersion=' + me.attributeVersionId,
                        title: i18n.getKey('验证产品属性配置表单') + "：属性版本(" + me.attributeVersionId + ")",
                        refresh: true
                    })

                }
            },
            {
                text: i18n.getKey('mappingLink'),
                disabled: isSku,
                handler: function () {
                    JSOpen({
                        id: 'product/mappinglinkpage',
                        url: path + "partials/product/mappinglink/main.html" +
                            "?productId=" + productId +
                            '&attributeVersionId=' + attributeVersionId,
                        title: i18n.getKey('mappingLink'),
                        refresh: true
                    })
                }
            },
            {
                text: i18n.getKey('manager') + i18n.getKey('productAttributeProfile'),
                handler: function () {
                    controller.manageProductProfile(productId, attributeVersionId);
                }
            },
            {
                //配置可配置产品中属性单向关联关系v2
                text: i18n.getKey('singleWayAttributeRegulationConfig'),
                disabled: isSku,
                handler: function () {
                    controller.openAttributeSingleWayRegulationVersion2(productId, attributeVersionId);
                }
            },
            {
                //配置可配置产品中各个属性的双向关联关系v2
                text: i18n.getKey('bothWayAttributeRegulationConfig'),
                disabled: isSku,
                handler: function () {
                    controller.openAttributeBothwayRegulationV2(productId, attributeVersionId);
                }
            },
            {
                //产品计价策略管理
                text: i18n.getKey('product') + i18n.getKey('计价策略'),
                disabledCls: 'menu-item-display-none',
                menu: {
                    items: [
                        {
                            text: i18n.getKey('产品计价策略V1'),
                            menu: [
                                {
                                    text: i18n.getKey('product') + i18n.getKey('pricingStrategy'),
                                    handler: function () {
                                        JSOpen({
                                            id: 'productPricingStrategy',
                                            url: path + "partials/pricingstrategy/main.html" +
                                                "?productId=" + productId +
                                                '&clazz=com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig' +
                                                '&attributeVersionId=' + attributeVersionId,
                                            title: i18n.getKey('product') + '(' + productId + ')' + i18n.getKey('pricingStrategy') + i18n.getKey('config'),
                                            refresh: true
                                        });

                                    }
                                },
                                {
                                    text: i18n.getKey('product') + i18n.getKey('costingStrategy'),
                                    handler: function () {
                                        JSOpen({
                                            id: 'productCostingStrategy',
                                            url: path + "partials/pricingstrategy/main.html" +
                                                "?productId=" + productId +
                                                '&clazz=com.qpp.cgp.domain.pricing.cost.ProductCostingConfig' +
                                                '&attributeVersionId=' + attributeVersionId,
                                            title: i18n.getKey('product') + '(' + productId + ')' + i18n.getKey('costingStrategy') + i18n.getKey('config'),
                                            refresh: true
                                        })
                                    }
                                },
                            ]
                        },
                        {
                            text: i18n.getKey('产品计价策略V2'),
                            menu: [
                                {
                                    text: '产品part计价配置',
                                    handler: function () {
                                        const controller = Ext.create('CGP.productattributeversion.controller.Controller'),
                                            params = {
                                                productClazz: clazz,
                                                productId: productId,
                                                productType: productType,
                                                attributeVersionId: attributeVersionId,
                                            };
                                        controller.createPricePartConfig(params, '');
                                    }
                                },
                                {
                                    text: '产品part成本配置',
                                    handler: function () {
                                        const controller = Ext.create('CGP.productattributeversion.controller.Controller'),
                                            params = {
                                                productClazz: clazz,
                                                productId: productId,
                                                productType: productType,
                                                attributeVersionId: attributeVersionId,
                                            };
                                        controller.createCostPartConfig(params, '');
                                    }
                                },
                            ]
                        },
                        {
                            //价格调整,各个区域可以有不同的价格
                            text: i18n.getKey('areaAmountRule'),
                            disabledCls: 'menu-item-display-none',
                            handler: function () {
                                controller.setAreaAmountRule(productId)
                            }
                        }
                    ]
                }
            },
            {
                text: i18n.getKey('产品计重策略'),
                disabledCls: 'menu-item-display-none',
                hidden: configurableProductId && isSku,
                menu: {
                    items: [
                        {
                            text: i18n.getKey('产品计重配置'),
                            disabledCls: 'menu-item-display-none',
                            handler: function () {
                                var productType = isSku ? 'SKU' : 'category';
                                JSOpen({
                                    id: 'productWeightConfig',
                                    url: path + "partials/product/productweightconfig/main.html" +
                                        '?productId=' + productId +
                                        '&productType=' + productType +
                                        '&attributeVersionId=' + attributeVersionId,
                                    title: i18n.getKey('productWeightConfig') + '(' + attributeVersionId + ')',
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('产品计重配置V2'),
                            disabledCls: 'menu-item-display-none',
                            handler: function () {
                                const controller = Ext.create('CGP.productattributeversion.controller.Controller'),
                                    params = {
                                        productId: productId,
                                        productType: productType,
                                        productClazz: clazz,
                                        attributeVersionId: attributeVersionId,
                                    };
                                controller.createWeightPartConfig(params, 'pricing');
                            }
                        },
                    ]
                }
            },
            {
                text: i18n.getKey('shippingStrategy'),
                disabledCls: 'menu-item-display-none',
                menu: {
                    items: [
                        {
                            text: i18n.getKey('qtyCharge'),
                            disabledCls: 'menu-item-display-none',
                            handler: function () {
                                JSOpen({
                                    id: 'qtyChargeStrategy',
                                    url: path + "partials/product/view/productshippingcostbyqty/main.html" +
                                        "?productId=" + productId +
                                        '&productType=' + productType +
                                        '&attributeVersionId=' + attributeVersionId,
                                    title: i18n.getKey('qtyCharge') + i18n.getKey('shippingStrategy') + '(' + productId + ')',
                                    refresh: true
                                });
                            }
                        }
                    ]
                }
            },
            {
                text: i18n.getKey('productionDaySetting'),
                disabled: configurableProductId && isSku,
                handler: function () {
                    var productType;
                    if (isSku) {
                        productType = 'SKU';
                    } else {
                        productType = 'Configurable';
                    }
                    JSOpen({
                        id: 'productionDaySetting',
                        url: path + "partials/productiondaysetting/main.html" +
                            '?productId=' + productId +
                            '&productType=' + productType +
                            '&attributeVersionId=' + attributeVersionId,
                        title: i18n.getKey('productionDaySetting') + '(' + productId + ')',
                        refresh: true
                    });
                }
            },
            {
                text: i18n.getKey('产品销售描述信息'),
                disabledCls: 'menu-item-display-none',
                hidden: true,
                disabled: isSku,//sku都无法配置
                handler: function () {
                    JSOpen({
                        id: 'productdescription',
                        url: path + 'partials/productdescription/main.html' +
                            '?productId=' + productId +
                            '&attributeVersionId=' + attributeVersionId,
                        title: i18n.getKey('产品销售描述信息') + '(' + productId + ')',
                        refresh: true
                    });
                }
            },
            {
                text: i18n.getKey('产品销售描述信息'),
                disabledCls: 'menu-item-display-none',
                hidden: isSku,//sku都无法配置
                handler: function () {
                    JSOpen({
                        id: 'productdescription',
                        url: path + 'partials/productdescription/main.html' +
                            '?productId=' + productId +
                            '&attributeVersionId=' + me.attributeVersionId,
                        title: i18n.getKey('产品销售描述信息') + '(' + productId + ')',
                        refresh: true
                    });
                }
            },
            {
                text: i18n.getKey('最小订购数量策略'),
                disabledCls: 'menu-item-display-none',
                handler: function () {
                    JSOpen({
                        id: 'productdescription',
                        url: path + 'partials/product/minimumorderquantityconfig/minimumorderquantityconfig.html' +
                            '?productId=' + productId +
                            '&productType=' + productType +
                            '&attributeVersionId=' + attributeVersionId,
                        title: i18n.getKey('最小订购数量策略') + '(' + productId + ')',
                        refresh: true
                    });
                }
            },
            {
                text: i18n.getKey('产品媒体图选定策略'),
                disabledCls: 'menu-item-display-none',
                disabled: isSku,//sku都无法配置
                handler: function () {
                    var controller = Ext.create('CGP.product.view.defaultproductpicture.controller.Controller');
                    var config = controller.getProductDefaultMediaConfig(productId, attributeVersionId);
                    if (config) {
                        JSOpen({
                            id: 'defaultproductpicture_edit',
                            url: path + 'partials/product/defaultproductpicture/edit.html' +
                                '?productId=' + productId +
                                '&attributeVersionId=' + attributeVersionId,
                            title: i18n.getKey('产品媒体图选定策略') + '(产品:' + productId + ')',
                            refresh: true
                        });
                    } else {
                        JSOpen({
                            id: 'defaultproductpicture_main',
                            url: path + 'partials/product/defaultproductpicture/main.html' +
                                '?productId=' + productId +
                                '&attributeVersionId=' + attributeVersionId,
                            title: i18n.getKey('产品媒体图选定策略') + '(产品:' + productId + ')',
                            refresh: true
                        });
                    }
                }
            },
            {
                text: i18n.getKey('产品生产基地配置'),
                disabledCls: 'menu-item-display-none',
                handler: function () {
                    var controller = Ext.create('CGP.manufactureproductionconfig.controller.Controller'),
                        productLocationsData = controller.getProductLocationsData(productId, attributeVersionId)[0],
                        productLocationsDataId = productLocationsData?._id || '';

                    JSOpen({
                        id: 'gridmanufactureproductionconfig',
                        url: path + 'partials/manufactureproductionconfig/gridmanufactureproductionconfig.html' +
                            '?id=' + productLocationsDataId +
                            '&productId=' + productId +
                            '&isSku=' + isSku +
                            '&attributeVersionId=' + attributeVersionId,
                        title: i18n.getKey('产品生产基地配置') + '(产品:' + productId + ')',
                        refresh: true
                    })
                }
            },
            {
                text: i18n.getKey('产品属性映射'),
                disabledCls: 'menu-item-display-none',
                hidden: true,
                handler: function () {

                    JSOpen({
                        id: 'productattributemapping',
                        url: path + 'partials/product/productattributemapping.html' +
                            '?productId=' + productId +
                            '&isSku=' + isSku +
                            '&attributeVersionId=' + attributeVersionId,
                        title: i18n.getKey('产品属性映射') + '(产品:' + productId + ')',
                        refresh: true
                    })
                }
            }
        ];
        me.callParent()
    }
})
