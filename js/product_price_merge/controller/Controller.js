/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_price_merge.controller.Controller", {
    getConfig: function (configId) {
        var result = null;
        var url = adminPath + `api/productVersionCompatibleConfigDTOs/${configId}`;
        JSAjaxRequest(url, "GET", false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText.data;
                }
            }
        }, true);
        return result;
    },
    saveConfig: function (data) {
        var controller = this;
        var url = adminPath + `api/productVersionCompatibleConfigDTOs`;
        var method = 'POST';
        var title = '新建成功';
        if (data._id) {
            method = 'PUT';
            url = adminPath + `api/productVersionCompatibleConfigDTOs/${data._id}`;
            title = '修改成功';

        }
        var jsonData = data;
        jsonData.domains = controller.DTOTODomain(data);
        JSAjaxRequest(url, method, true, jsonData, title, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var configId = responseText.data._id;
                    Ext.Msg.alert('提示', title, function () {
                        JSOpen({
                            id: 'product_price_merge_edit',
                            url: path + `partials/product_price_merge/edit.html?id=${configId}`,
                            title: `修改_产品计价映射(${configId})`,
                            refresh: true
                        });
                    });
                }
            }
        }, true);
    },
    /**
     * DTO转domain
     * @constructor
     */
    DTOTODomain: function (DTO) {
        if (DTO.configType == 'expressionMapping') {
            var domains = [
                {
                    clazz: "com.qpp.cgp.domain.product.compatible.MultiToMultiConvertConfig",
                    "sourceConfigurableSkuAttributeCodes": DTO.sourceAttributes.map(function (item) {
                        return item.code;
                    }),
                    "targetConfigurableSkuAttributeCodes": DTO.targetAttributes.map(function (item) {
                        return item.code;
                    }),
                    valueConvertExpression: DTO.mappings.items[0].expression
                }
            ];
        } else if (DTO.configType == 'guiMapping') {
            var mappings = DTO.mappings.items;
            var domains = [];
            mappings.map(function (item) {
                var rule = null;
                if (item.configType == 'gui') {
                    rule = {
                        clazz: "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                        "targetConfigurableSkuAttributeCode": item.targetAttribute.code,
                        "sourceConfigurableSkuAttributeCode": item.sourceAttribute.code,
                        "valueConvert": {
                            "rows": item.rules,
                            "clazz": "com.qpp.cgp.domain.product.compatible.ValueMappingTable"
                        },
                    };
                } else if (item.configType == 'expression') {
                    rule = {
                        clazz: "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                        "targetConfigurableSkuAttributeCode": item.targetAttribute.code,
                        "sourceConfigurableSkuAttributeCode": item.sourceAttribute.code,
                        valueConvertExpression: item.expression
                    };
                }
                domains.push(rule);
            });
        }
        return domains;
    },
    /**
     * 根据输入输出属性，构建上下文
     *
     * OneToOne
     *     attrs: sku产品+属性版本生成的attrs上下文
     *     sourceValue:源属性的值
     *     sourceConfigurableSkuAttributeCode: 源属性的code
     *     targetValue: 目标属性的默认值
     *     targetConfigurableSkuAttributeCode 目标属性的code
     * MultiToMulti
     *     attrs: sku产品+属性版本生成的attrs上下文
     *     sourceValues: 多对多配置对应的数据源的可配置属性Code 和对应的sku属性值的 map
     *     targetValues: 多对多配置对应的目标的可配置属性Code 和对应的sku属性默认值的 map
     *
     *
     */
    buildContextStore: function (type, inputAttrsStore, inputAttr, outputAttrsStore, outputAttr, contextStore) {

        var inputData = inputAttrsStore.proxy.data;
        var outputData = outputAttrsStore.proxy.data;
        var arr = [];
        if (type == 'OneToOne') {
            inputData.map(function (sku) {
                var attribute = sku.attribute;
                var attributeOptions = sku.attributeOptions || attribute.options;
                var contextItem = {
                    key: `${sku.code}(id:${sku.id})`,
                    type: 'attribute',//无实际作用
                    valueType: attribute.valueType,
                    selectType: attribute.selectType,
                    attrOptions: attributeOptions,
                    required: sku.required,
                    isDesc: sku.isDesc,//是否为Design属性
                    isSku: sku.isSku,//boolean
                    displayName: sku.displayName + '(Sku属性code:' + sku.code + ')',
                    path: 'attrs',//该属性在上下文中的路径
                    keyType: 'skuCode',
                    keyTypeDisplay: '源产品上下文',//用于分组展示title
                    code: sku.code,
                    attributeInfo: sku,
                    name: sku.name,
                    id: sku.id,
                    allowArgsToAttrs: false,//是否允许转成attrs
                };
                arr.push(contextItem);
            });

            //特殊上下文
            arr.push({
                key: 'sourceValue',
                type: 'attribute',//无实际作用
                valueType: inputAttr.attribute.valueType,
                selectType: inputAttr.attribute.selectType,
                attrOptions: inputAttr.attributeOptions || inputAttr.attribute.options,
                required: inputAttr.required,
                isDesc: inputAttr.isDesc,//是否为Design属性
                isSku: inputAttr.isSku,//boolean
                displayName: inputAttr.displayName + '(Sku属性code:' + inputAttr.code + ')',
                path: 'sourceValue',//该属性在上下文中的路径
                keyType: 'skuId',
                keyTypeDisplay: '输入属性',//用于分组展示title
                code: 'sourceValue',
                attributeInfo: {
                    id: 'sourceValue',
                    code: 'sourceValue',
                    displayName: '输入属性的值'
                },
                name: inputAttr.name,
                id: inputAttr.id,
                allowArgsToAttrs: false,//是否允许转成attrs
            });
            arr.push({
                key: 'sourceConfigurableSkuAttributeCode',
                type: 'sourceConfigurableSkuAttributeCode',//无实际作用
                valueType: inputAttr.attribute.valueType,
                selectType: inputAttr.attribute.selectType,
                attrOptions: inputAttr.attributeOptions || inputAttr.attribute.options,
                required: inputAttr.required,
                isDesc: inputAttr.isDesc,//是否为Design属性
                isSku: inputAttr.isSku,//boolean
                displayName: inputAttr.displayName + '(Sku属性code:' + inputAttr.code + ')',
                path: 'sourceConfigurableSkuAttributeCode',//该属性在上下文中的路径
                keyType: 'skuId',
                keyTypeDisplay: '输入属性',//用于分组展示title
                code: 'sourceConfigurableSkuAttributeCode',
                attributeInfo: {
                    id: 'sourceConfigurableSkuAttributeCode',
                    code: 'sourceConfigurableSkuAttributeCode',
                    displayName: '输入属性的Code'
                },
                name: inputAttr.name,
                id: inputAttr.id,
                allowArgsToAttrs: false,//是否允许转成attrs
            });

            arr.push({
                key: 'targetValue',
                type: 'attribute2',//无实际作用
                valueType: outputAttr.attribute.valueType,
                selectType: outputAttr.attribute.selectType,
                attrOptions: outputAttr.attributeOptions || outputAttr.attribute.options,
                required: outputAttr.required,
                isDesc: outputAttr.isDesc,//是否为Design属性
                isSku: outputAttr.isSku,//boolean
                displayName: '输出属性的默认值',
                path: 'targetValue',//该属性在上下文中的路径
                keyType: 'special',
                keyTypeDisplay: '输出属性',//用于分组展示title
                code: 'targetValue',
                attributeInfo: {
                    id: 'targetValue',
                    code: 'targetValue',
                    displayName: '输出属性的默认值'
                },
                name: outputAttr.name,
                id: outputAttr.id,
                allowArgsToAttrs: false,//是否允许转成attrs
            });
            arr.push({
                key: 'targetConfigurableSkuAttributeCode',
                type: 'attribute2',//无实际作用
                valueType: outputAttr.attribute.valueType,
                selectType: outputAttr.attribute.selectType,
                attrOptions: outputAttr.attributeOptions || outputAttr.attribute.options,
                required: outputAttr.required,
                isDesc: outputAttr.isDesc,//是否为Design属性
                isSku: outputAttr.isSku,//boolean
                displayName: '输出属性的Code',
                path: 'targetConfigurableSkuAttributeCode',//该属性在上下文中的路径
                keyType: 'special',
                keyTypeDisplay: '输出属性',//用于分组展示title
                code: outputAttr.code,
                attributeInfo: {
                    id: 'targetConfigurableSkuAttributeCode',
                    code: 'targetConfigurableSkuAttributeCode',
                    displayName: '输出属性的Code'
                },
                name: outputAttr.name,
                id: outputAttr.id,
                allowArgsToAttrs: false,//是否允许转成attrs
            });

        } else if (type == 'MultiToMulti') {

            inputData.map(function (sku) {
                var attribute = sku.attribute;
                var attributeOptions = sku.attributeOptions || attribute.options;
                var contextItem = {
                    key: `${sku.code}(id:${sku.id})`,
                    type: 'sourceValues',//无实际作用
                    valueType: attribute.valueType,
                    selectType: attribute.selectType,
                    attrOptions: attributeOptions,
                    required: sku.required,
                    isDesc: sku.isDesc,//是否为Design属性
                    isSku: sku.isSku,//boolean
                    displayName: sku.displayName + '(Sku属性code:' + sku.code + ')',
                    path: 'attrs',//该属性在上下文中的路径
                    keyType: 'skuId',
                    keyTypeDisplay: '源产品上下文',//用于分组展示title
                    code: sku.code,
                    attributeInfo: sku,
                    name: sku.name,
                    id: sku.id,
                    allowArgsToAttrs: false,//是否允许转成attrs
                };
                arr.push(contextItem);
            });
            outputData.map(function (sku) {
                var attribute = sku.attribute;
                var attributeOptions = sku.attributeOptions || attribute.options;
                var contextItem = {
                    key: `${sku.code}(id:${sku.id})`,
                    type: 'targetValues',//无实际作用
                    valueType: attribute.valueType,
                    selectType: attribute.selectType,
                    attrOptions: attributeOptions,
                    required: sku.required,
                    isDesc: sku.isDesc,//是否为Design属性
                    isSku: sku.isSku,//boolean
                    displayName: sku.displayName + '的默认值;(Sku属性code:' + sku.code + ')',
                    path: 'attrs',//该属性在上下文中的路径
                    keyType: 'skuCode',
                    keyTypeDisplay: '目标产品上下文',//用于分组展示title
                    code: sku.code,
                    attributeInfo: sku,
                    name: sku.name,
                    id: sku.id,
                    allowArgsToAttrs: false,//是否允许转成attrs
                };
                arr.push(contextItem);
            });
        }

        contextStore.loadData(arr);
        return contextStore;
    }
});