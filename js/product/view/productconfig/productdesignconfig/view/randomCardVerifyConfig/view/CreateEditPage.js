/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.model.mainModel',
    'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.store.mainStore',
    'CGP.common.conditionv2.view.KeyToConditionGrid'
])
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.view.CreateEditPage', {
    extend: 'Ext.ux.ui.EditPage',
    alias: 'widget.createEditPage',
    block: 'abc',
    gridPage: 'main.html',
    initComponent: function () {
        var me = this,
            type = JSGetQueryString('type'),
            configId = JSGetQueryString('_id'),
            mvtId = JSGetQueryString('mvtId'),
            mvtCode = JSGetQueryString('mvtCode'),
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            productConfigDesignId = JSGetQueryString('productConfigDesignId'),
            controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.controller.Controller'),
            contextStore = controller.getConditionContextStore();

        me.config = {
            block: me.block,
            tbarCfg: {
                hiddenButtons: ['create', 'clear', 'delete', 'config', 'help', 'copy'],
                btnSave: {
                    handler: function (btn) {
                        var tools = btn.ownerCt,
                            form = tools.ownerCt,
                            originUrl = adminPath + 'api/layerCheckConfigOfMVT',
                            result = form.diyGetValue();

                        if (form.isValid()) {
                            JSCreateOrEditPageRefresh(originUrl, result, '_id', configId, function (data) {
                                console.log(data)
                            });
                        }
                    }
                },
                btnGrid: {
                    handler: function () {
                        JSOpen({
                            id: 'propertySimplifyConfig',
                            url: path + 'partials/product/productconfig/productdesignconfig/randomCardVerifyConfig/' + me.gridPage +
                                '?id=' + mvtId +
                                '&code=' + mvtCode +
                                '&type=' + type +
                                '&productId=' + productId +
                                '&productConfigDesignId=' + productConfigDesignId +
                                '&attributeVersionId=' + attributeVersionId,
                            title: i18n.getKey('随机卡图库验证图层配置') + `(${type})`,
                            refresh: true
                        })
                    }
                },
                btnReset: {
                    handler: function () {
                        location.reload();
                    },
                },
            },
            formCfg: {
                model: 'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.model.mainModel',
                remoteCfg: false,
                layout: 'vbox',
                items: [
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('productConfigDesignId'),
                        hidden: true,
                        name: 'productConfigDesignId',
                        itemId: 'productConfigDesignId',
                        listeners: {
                            afterrender: function (comp) {
                                comp.setValue(productConfigDesignId);
                            }
                        }
                    },
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('编号'),
                        hidden: true,
                        name: 'id',
                        itemId: 'id',
                    },
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('clazz'),
                        hidden: true,
                        name: 'clazz',
                        itemId: 'clazz',
                        value: 'com.qpp.cgp.domain.LayerCheckConfigOfMVT',
                    },
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('描述'),
                        name: 'description',
                        itemId: 'description',
                    },
                    {
                        xtype: 'fileuploadv2',
                        fieldLabel: i18n.getKey('图片'),
                        name: 'imagePath',
                        itemId: 'imagePath',
                        valueUrlType: 'part',
                        allowBlank: false,
                        allowFileType: ['image/*', 'application/pdf'],
                        width: 450,
                    },
                    {
                        xtype: 'key_to_condition_grid',
                        width: 700,
                        name: 'conditionDTO',
                        itemId: 'conditionDTO',
                        fieldLabel: i18n.getKey('执行条件'),
                        allowBlank: false,
                        returnType: 'ExpressionDto',
                        defaultReturnValue: {
                            "clazz": "IfCondition",
                            "statement": {
                                "clazz": "ReturnStructure",
                                "value": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Boolean",
                                    "value": true
                                }
                            },
                            "condition": null
                        },
                        winConfig: {
                            formConfig: {
                                selectType: 'NON',
                                valueType: 'Boolean',
                                outputValueFieldConfig: {
                                    initBaseConfig: {
                                        clazzReadOnly: false,
                                        defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                        defaultValueType: 'Boolean',
                                        valueTypeReadOnly: true,
                                    },
                                },//输出值的组件配置
                            }
                        },
                        contextStore: contextStore,
                    },
                    {
                        xtype: 'textfield',
                        name: 'condition',
                        itemId: 'condition',
                        allowBlank: true,
                        hidden: true,
                        diyGetValue: function () {
                            var me = this,
                                formCfg = me.ownerCt,
                                condition = formCfg.getComponent('conditionDTO'),
                                data = condition.diyGetValue();

                            if (data) {
                                var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                    contextStore: contextStore
                                });

                                var controller = conditionController.builderController(data);

                                data = controller.generate();
                            }

                            return data;
                        },
                        diySetValue: function (data) {
                            var me = this;
                            me.originalData = data;
                        },
                        fieldLabel: i18n.getKey('conditionDTO'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'materialViewType',
                        itemId: 'materialViewType',
                        hidden: true,
                        diyGetValue: function () {
                            var typeGather = {
                                SMVT: 'com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType',
                                MMVT: 'com.qpp.cgp.domain.bom.MaterialMvt',
                                PMVT: 'com.qpp.cgp.domain.bom.ProductMaterialViewType'
                            }
                            return {
                                code: mvtCode,
                                clazz: typeGather[type],
                            }
                        }
                    }
                ],
                diyGetValue: function () {
                    var me = this,
                        items = me.items.items,
                        result = {};
                    items.forEach(item => result[item.itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue());
                    return result;
                },
                diySetValue: function (data) {
                    var me = this,
                        items = me.items.items;

                    items.forEach(item => {
                        var {itemId, isFilterComp} = item;

                        if (!isFilterComp) {
                            item.diySetValue ? item.diySetValue(data[itemId]) : item.setValue(data[itemId]);
                        }
                    })
                },
                listeners: {
                    afterrender: function (form) {
                        if (configId) {
                            var url = adminPath + `api/layerCheckConfigOfMVT/${configId}`,
                                data = JSGetQuery(url);

                            form.diySetValue(data)
                        }
                    }
                }
            },
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})