/**
 * Created by nan on 2019/1/25.
 */
Ext.Loader.syncRequire([
    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ValueMapping',
    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.CalculateValueMapping',
    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.multidiscreteattributeenableoptionmapping.view.EnableOptionMappingPanel',
]);
Ext.onReady(function () {
    var productId = parseInt(JSGetQueryString('productId')),
        activeTab = JSGetQueryString('activeTab'),
        page = Ext.create('Ext.container.Viewport', {
            layout: 'fit',
            items: [
                {
                    xtype: 'tabpanel',
                    itemId: 'containerPanel',
                    autoScroll: true,
                    items: []
                }
            ]
        });
    var profileStore = Ext.create('CGP.product.view.productattributeprofile.store.ProfileStore', {
        storeId: 'profileStore',//创建一个profileStore用于其他位置引用
        params: {
            filter: Ext.JSON.encode([{
                name: 'productId',
                type: 'number',
                value: productId
            }])
        }
    });
    var ProductAttributeStore = Ext.create('CGP.product.view.managerskuattribute.skuattributeconstrainterversion2.store.ProductAttributeStore', {
        storeId: 'productAttributeStore',//创建一个productAttributeStore用于其他位置引用
        productId: productId
    });
    var contextData = JSBuildProductContentData(productId, 'args.context');
    var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contentAttributeStore',
        data: contextData
    });
    var skuAttributeStore = Ext.create('CGP.product.view.managerskuattribute.skuattributeconstrainterversion2.store.ProductAttributeStore', {
        productId: productId,
        listeners: {
            load: function () {
                var containerPanel = page.getComponent('containerPanel');
                var grid = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SuperSingleMappingGrid', {
                    productId: productId,
                    skuAttributeStore: skuAttributeStore,
                    itemId: 'conditionOneWayValueMapping',
                    clazz: 'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayValueMapping',
                    filterItem: [
                        {
                            xtype: 'textfield',
                            hidden: true,
                            isLike: false,
                            name: 'clazz',
                            itemId: 'clazz',
                            type: 'string',
                            value: 'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayValueMapping'
                        }
                    ],
                    gridtbar: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('add'),
                            iconCls: 'icon_add',
                            handler: function (btn) {
                                var panel = btn.ownerCt.ownerCt;
                                skuAttributeStore.load();
                                var win = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.AdvancedSingleMappingWindow', {
                                    productId: productId,
                                    createOrEdit: 'create',
                                    record: null,
                                    skuAttributeStore: skuAttributeStore,
                                    grid: panel
                                });
                                win.show();
                            }
                        },
                        {
                            xtype: 'button',
                            text: i18n.getKey('refresh'),
                            iconCls: 'icon_refresh',
                            handler: function (btn) {
                                var panel = btn.ownerCt.ownerCt;
                                var grid = panel.items.items[0];
                                grid.store.load();
                            }
                        }],
                    title: '<font>' + i18n.getKey('条件单向属性映射') + '</font>',
                    columns: [
                        {
                            dataIndex: 'executeCondition',
                            tdCls: 'vertical-middle',
                            sortable: false,
                            width: 300,
                            xtype: 'componentcolumn',
                            text: i18n.getKey('映射执行条件'),
                            renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                                var grid = gridView.ownerCt;
                                if ((value.executeAttributeInput && value.executeAttributeInput.operation.operations.length > 0) ||
                                    value.executeProfileItemIds.length > 0 ||
                                    value.executeAttributeInput.conditionType == 'custom') {
                                    return {
                                        xtype: 'displayfield',
                                        value: '<a href="#")>查看执行条件</a>',
                                        listeners: {
                                            render: function (display) {
                                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                ela.on("click", function () {
                                                    var controller = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller');
                                                    //controller.checkCondition(value, grid.skuAttributeStore, grid.productId);
                                                    controller.checkConditionV2(value, grid.ownerCt.skuAttributeStore, grid.ownerCt.productId);
                                                });
                                            }
                                        }
                                    };

                                } else {
                                    return {
                                        xtype: 'displayfield',
                                        value: '<font color="green">无条件执行</font>'
                                    };
                                }
                            }
                        },
                    ]
                });
                var grid2 = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SuperSingleMappingGrid', {
                    productId: productId,
                    itemId: 'oneWaySimpleValueMaping',
                    clazz: 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleValueMapping',
                    skuAttributeStore: skuAttributeStore,
                    title: '<font>' + i18n.getKey('固定值单向属性映射') + '</font>',
                    filterItem: [
                        {
                            xtype: 'textfield',
                            hidden: true,
                            isLike: false,
                            name: 'clazz',
                            itemId: 'clazz',
                            type: 'string',
                            value: 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleValueMapping'
                        }
                    ],
                    gridtbar: [{
                        xtype: 'button',
                        text: i18n.getKey('add'),
                        iconCls: 'icon_add',
                        handler: function (btn) {
                            var panel = btn.ownerCt.ownerCt;
                            skuAttributeStore.load();
                            var controller = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller');
                            controller.addWindow(productId, 'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ValueMapping', panel);
                        }
                    }, {
                        xtype: 'button',
                        text: i18n.getKey('refresh'),
                        iconCls: 'icon_refresh',
                        handler: function (btn) {
                            var panel = btn.ownerCt.ownerCt;
                            var grid = panel.items.items[0];
                            grid.store.load();
                        }
                    }],
                    columns: [
                        {
                            dataIndex: 'inputs',
                            sortable: false,
                            width: 300,
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('input') + i18n.getKey('attribute'),
                            renderer: function (inputs, metadata, record) {
                                var resultStr = [];
                                for (var i = 0; i < inputs.length; i++) {
                                    var skuAttributeRecord = skuAttributeStore.findRecord('id', inputs[i].propertyPath.skuAttributeId);
                                    var skuAttributeData = skuAttributeRecord.getData();
                                    var valueData = null;
                                    if (skuAttributeData.attribute.selectType == 'NON') {//输入类型
                                        if (skuAttributeData.attribute.inputType == 'Date') {
                                            valueData = new Date(parseInt(inputs[i].value.value)).toLocaleString();
                                        } else {
                                            valueData = inputs[i].value.value;
                                        }
                                    } else {
                                        //选项类型
                                        var options = skuAttributeData.attribute.options;
                                        if (skuAttributeData.attribute.selectType == 'SINGLE') {//单选，
                                            valueData = '';
                                            var optionId = inputs[i].value.value;
                                            for (var k = 0; k < options.length; k++) {
                                                if (optionId == options[k].id) {
                                                    valueData = options[k].name;
                                                    break;
                                                }
                                            }
                                        } else {//多选
                                            valueData = [];
                                            var optionIds = inputs[i].value.value.split(',');
                                            for (var j = 0; j < optionIds.length; j++) {
                                                for (var k = 0; k < options.length; k++) {
                                                    if (optionIds[j] == options[k].id) {
                                                        valueData.push(options[k].name);
                                                    }
                                                }
                                            }
                                            valueData = '[' + valueData.toString() + ']';
                                        }
                                    }
                                    resultStr.push({
                                        title: skuAttributeRecord.get('displayName') + '(' + inputs[i].propertyPath.skuAttributeId + ')的属性值为',
                                        value: valueData
                                    })
                                }
                                return JSCreateHTMLTable(resultStr);
                            }
                        },
                        {
                            dataIndex: 'outputs',
                            sortable: false,
                            flex: 1,
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('output') + i18n.getKey('attribute'),
                            renderer: function (outputs, me, record) {
                                var resultStr = [];
                                for (var i = 0; i < outputs.length; i++) {
                                    var skuAttributeRecord = skuAttributeStore.findRecord('id', outputs[i].propertyPath.skuAttributeId);
                                    var skuAttributeData = skuAttributeRecord.getData();
                                    var valueData = null;
                                    if (skuAttributeData.attribute.selectType == 'NON') {//输入类型
                                        valueData = outputs[i].value.value;
                                    } else {
                                        //选项类型
                                        var options = skuAttributeData.attribute.options;
                                        if (skuAttributeData.attribute.selectType == 'SINGLE') {//单选，
                                            valueData = '';
                                            var optionId = outputs[i].value.value;
                                            for (var k = 0; k < options.length; k++) {
                                                if (optionId == options[k].id) {
                                                    valueData = options[k].name;
                                                    break;
                                                }
                                            }
                                        } else {//多选
                                            valueData = [];
                                            var optionIds = outputs[i].value.value.split(',');
                                            for (var j = 0; j < optionIds.length; j++) {
                                                for (var k = 0; k < options.length; k++) {
                                                    if (optionIds[j] == options[k].id) {
                                                        valueData.push(options[k].name);
                                                    }
                                                }
                                            }
                                            valueData = '[' + valueData.toString() + ']';
                                        }
                                    }
                                    resultStr.push({
                                        title: skuAttributeRecord.get('displayName') + '(' + outputs[i].propertyPath.skuAttributeId + ')的属性值为',
                                        value: valueData
                                    })
                                }

                                return JSCreateHTMLTable(resultStr);
                            }
                        }
                    ]
                });
                var grid3 = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SuperSingleMappingGrid', {
                    itemId: 'oneWaySimpleCalculateValueMaping',
                    productId: productId,
                    skuAttributeStore: skuAttributeStore,
                    title: '<font >' + i18n.getKey('计算值单向属性映射') + '</font>',
                    clazz: 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueMapping',
                    filterItem: [
                        {
                            xtype: 'textfield',
                            hidden: true,
                            isLike: false,
                            name: 'clazz',
                            itemId: 'clazz',
                            type: 'string',
                            value: 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueMapping'
                        }
                    ],
                    gridtbar: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('add'),
                            iconCls: 'icon_add',
                            handler: function (btn) {
                                var panel = btn.ownerCt.ownerCt;
                                skuAttributeStore.load();
                                var controller = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller');
                                controller.addWindow(productId,
                                    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.CalculateValueMapping',
                                    panel);
                            }
                        },
                        {
                            xtype: 'button',
                            text: i18n.getKey('refresh'),
                            iconCls: 'icon_refresh',
                            handler: function (btn) {
                                var panel = btn.ownerCt.ownerCt;
                                var grid = panel.items.items[0];
                                grid.store.load();
                            }
                        }],
                    columns: [
                        {
                            dataIndex: 'inSkuAttributeIds',
                            sortable: false,
                            tdCls: 'vertical-middle',
                            width: 300,
                            text: i18n.getKey('input') + i18n.getKey('attribute'),
                            renderer: function (value, me, record) {
                                var resultStr = '';
                                for (var i = 0; i < value.length; i++) {
                                    var skuAttributeRecord = skuAttributeStore.findRecord('id', value[i]);
                                    if (i % 2 != 0) {
                                        resultStr += skuAttributeRecord.get('displayName') + '(' + value[i] + ')<br>';
                                    } else {
                                        if (value.length == 1) {
                                            resultStr += skuAttributeRecord.get('displayName') + '(' + value[i] + ')';
                                        } else {
                                            resultStr += skuAttributeRecord.get('displayName') + '(' + value[i] + '),';
                                        }
                                    }
                                }
                                return resultStr;

                            }
                        },
                        {
                            dataIndex: 'outputs',
                            sortable: false,
                            flex: 1,
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('output') + i18n.getKey('attribute'),
                            renderer: function (value, me, record) {
                                var resultStr = '';
                                for (var i = 0; i < value.length; i++) {
                                    var skuAttributeRecord = skuAttributeStore.findRecord('id', value[i].propertyPath.skuAttributeId);
                                    var skuAttributeData = skuAttributeRecord.getData();
                                    resultStr += skuAttributeRecord.get('displayName') + '(' + value[i].propertyPath.skuAttributeId + ')的属性值为： ';
                                    if (skuAttributeData.attribute.inputType == 'Date') {
                                        resultStr += new Date(parseInt(inputs[i].value.value)).toLocaleString() + '<br>';
                                    } else {
                                        resultStr += '<div style=" display:inline;white-space:normal;word-wrap:break-word; overflow:hidden;">' + value[i].value.calculationExpression + '</div><br>';
                                    }
                                }
                                return resultStr;
                            }
                        }
                    ]
                });
                var grid4 = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SuperSingleMappingGrid', {
                    itemId: 'calculateConditionGrid',
                    productId: productId,
                    skuAttributeStore: skuAttributeStore,
                    clazz: 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueConditionMapping',
                    title: '<font >' + i18n.getKey('自定义属性计算值映射') + '</font>',
                    filterItem: [
                        {
                            xtype: 'textfield',
                            hidden: true,
                            isLike: false,
                            name: 'clazz',
                            itemId: 'clazz',
                            type: 'string',
                            value: 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueConditionMapping'
                        }
                    ],
                    gridtbar: [{
                        xtype: 'button',
                        text: i18n.getKey('add'),
                        iconCls: 'icon_add',
                        handler: function (btn) {
                            var panel = btn.ownerCt.ownerCt;
                            skuAttributeStore.load();
                            var controller = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller');
                            controller.addWindow(productId, 'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.calculatevaluecondition.Edit', panel);
                        }
                    }, {
                        xtype: 'button',
                        text: i18n.getKey('refresh'),
                        iconCls: 'icon_refresh',
                        handler: function (btn) {
                            var panel = btn.ownerCt.ownerCt;
                            var grid = panel.items.items[0];
                            grid.store.load();
                        }
                    }],
                    columns: [
                        {
                            text: i18n.getKey('inputKeys'),
                            dataIndex: 'inputGroups',
                            xtype: 'gridcolumn',
                            itemId: 'inputGroups',
                            width: 150,
                            renderer: function (value, metadata, record) {
                                var inputKeys = [];
                                Ext.Array.each(value, function (el) {
                                    inputKeys = Ext.Array.merge(inputKeys, el["inputKeys"]);
                                });
                                var val = Ext.Array.map(inputKeys, function (el) {
                                    return el.name;
                                });
                                metadata.tdAttr = 'data-qtip="' + val.join(',') + '"';
                                return val.join(',');
                            }
                        },
                        {
                            dataIndex: 'outputs',
                            sortable: false,
                            flex: 1,
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('output') + i18n.getKey('attribute'),
                            renderer: function (value, me, record) {
                                var resultStr = '';
                                for (var i = 0; i < value.length; i++) {
                                    var skuAttributeRecord = skuAttributeStore.findRecord('id', value[i].propertyPath.skuAttributeId);
                                    var skuAttributeData = skuAttributeRecord.getData();
                                    resultStr += skuAttributeRecord.get('displayName') + '(' + value[i].propertyPath.skuAttributeId + ')的属性值为： ';
                                    if (skuAttributeData.attribute.inputType == 'Date') {
                                        resultStr += new Date(parseInt(inputs[i].value.value)).toLocaleString() + '<br>';
                                    } else {
                                        resultStr += '<div style=" display:inline;white-space:normal;word-wrap:break-word; overflow:hidden;">' + value[i].value.calculationExpression + '</div><br>';
                                    }
                                }
                                return resultStr;
                            }
                        }
                    ]
                });
                var grid5 = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SuperSingleMappingGrid', {
                    itemId: 'oneWayValueMappingByExpression',
                    productId: productId,
                    skuAttributeStore: skuAttributeStore,
                    clazz: 'com.qpp.cgp.domain.attributemapping.oneway.ExpressionConditionOneWayValueMapping',
                    title: '<font >' + i18n.getKey('表达式单向属性映射') + '</font>',
                    filterItem: [
                        {
                            xtype: 'textfield',
                            hidden: true,
                            isLike: false,
                            name: 'clazz',
                            itemId: 'clazz',
                            type: 'string',
                            value: 'com.qpp.cgp.domain.attributemapping.oneway.ExpressionConditionOneWayValueMapping'
                        }
                    ],
                    gridtbar: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('add'),
                            iconCls: 'icon_add',
                            handler: function (btn) {
                                var panel = btn.ownerCt.ownerCt;
                                skuAttributeStore.load();
                                var controller = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller');
                                controller.addWindow(productId,
                                    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ExpressionSingleMappingWindow',
                                    panel);
                            }
                        },
                        {
                            xtype: 'button',
                            text: i18n.getKey('refresh'),
                            iconCls: 'icon_refresh',
                            handler: function (btn) {
                                var panel = btn.ownerCt.ownerCt;
                                var grid = panel.items.items[0];
                                grid.store.load();
                            }
                        }],
                    columns: []
                });
                /**
                 * group的值映射
                 * @type {CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SuperSingleMappingGrid}
                 */
                var grid6 = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SuperSingleMappingGrid', {
                    productId: productId,
                    skuAttributeStore: skuAttributeStore,
                    itemId: 'conditionOneWayGroupValueMapping',
                    clazz: 'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayGroupValueMapping',
                    filterItem: [
                        {
                            xtype: 'textfield',
                            hidden: true,
                            isLike: false,
                            name: 'clazz',
                            itemId: 'clazz',
                            type: 'string',
                            value: 'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayGroupValueMapping'
                        }
                    ],
                    gridtbar: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('add'),
                            iconCls: 'icon_add',
                            handler: function (btn) {
                                var panel = btn.ownerCt.ownerCt;
                                skuAttributeStore.load();
                                var win = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.AdvancedSingleMappingWindow', {
                                    productId: productId,
                                    mode: 'group',
                                    createOrEdit: 'create',
                                    record: null,
                                    skuAttributeStore: skuAttributeStore,
                                    grid: panel
                                });
                                win.show();
                                /*
                                                                var data = {
                                                                    "executeCondition": {
                                                                        "clazz": "com.qpp.cgp.domain.executecondition.ExecuteCondition",
                                                                        "executeProfileItemIds": [
                                                                            "83302860"
                                                                        ],
                                                                        "executeAttributeInput": {
                                                                            "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
                                                                            "conditionType": "normal",
                                                                            "operation": {
                                                                                "clazz": "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                                                                                "operations": [],
                                                                                "operator": "AND"
                                                                            }
                                                                        }
                                                                    },
                                                                    "mappingRules": [
                                                                        {
                                                                            "input": {
                                                                                "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
                                                                                "conditionType": "normal",
                                                                                "operation": {
                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                                                                                    "operations": [
                                                                                        {
                                                                                            "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                                                                            "operations": [
                                                                                                {
                                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                                                                                    "propertyName": "Enable",
                                                                                                    "attributeProfile": {
                                                                                                        "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                                        "_id": "83302866"
                                                                                                    },
                                                                                                    "skuAttributeId": "83289088",
                                                                                                    "skuAttribute": {
                                                                                                        "id": 83289088,
                                                                                                        "name": "",
                                                                                                        "inputType": "",
                                                                                                        "displayName": "nantest",
                                                                                                        "description": "",
                                                                                                        "attribute": {
                                                                                                            "id": 16068918,
                                                                                                            "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                                                                                                            "modifiedDate": 1710226626662,
                                                                                                            "modifiedBy": "140800",
                                                                                                            "name": "nantest",
                                                                                                            "required": false,
                                                                                                            "inputType": "TextField",
                                                                                                            "validationExp": "",
                                                                                                            "options": [],
                                                                                                            "code": "nantest",
                                                                                                            "showInFrontend": false,
                                                                                                            "sortOrder": 0,
                                                                                                            "valueType": "String",
                                                                                                            "selectType": "NON"
                                                                                                        },
                                                                                                        "isSku": true,
                                                                                                        "detail": "",
                                                                                                        "placeholder": "",
                                                                                                        "required": true,
                                                                                                        "code": "nantest",
                                                                                                        "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                                                                                        "options": [],
                                                                                                        "attributeId": 16068918,
                                                                                                        "attributeName": "nantest<83289088>",
                                                                                                        "attributeNameV2": "nantest<16068918>",
                                                                                                        "attributeOptions": null
                                                                                                    }
                                                                                                },
                                                                                                {
                                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                                    "value": "true"
                                                                                                }
                                                                                            ],
                                                                                            "operator": "==",
                                                                                            "operationType": "simple"
                                                                                        }
                                                                                    ],
                                                                                    "operator": "AND"
                                                                                }
                                                                            },
                                                                            "outputs": [
                                                                                {
                                                                                    "id": "000402c6-6b82-4aec-c1e7-8b357d3e22b7",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupEnable,",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "afda92a4-eacd-4ae1-fc2c-d096389c0999",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Enable"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "9780ab6b-5c9a-4fe5-f14d-ab89310dc492",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "RecoverGroupDefaultValue",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "cd885dec-6dbb-42ea-8c8f-36d56abc57d5",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Value"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "120b4ebf-ce29-4ee2-8e69-fc58e3c505f0",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupHidden",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "d1a5685e-8f8a-4097-c804-ae8bd1ee0d3d",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Hidden"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "fccddac5-5ba1-4f21-8162-79365d3f0372",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupDisable",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "6e64a227-5db5-4b68-e0fb-c5a6d588007a",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302861,
                                                                                        "propertyName": "Enable"
                                                                                    }
                                                                                }
                                                                            ],
                                                                            "description": ""
                                                                        },
                                                                        {
                                                                            "input": {
                                                                                "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
                                                                                "conditionType": "normal",
                                                                                "operation": {
                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                                                                                    "operations": [
                                                                                        {
                                                                                            "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                                                                            "operations": [
                                                                                                {
                                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                                                                                    "propertyName": "Enable",
                                                                                                    "attributeProfile": {
                                                                                                        "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                                        "_id": "83302866"
                                                                                                    },
                                                                                                    "skuAttributeId": "83289088",
                                                                                                    "skuAttribute": {
                                                                                                        "id": 83289088,
                                                                                                        "name": "",
                                                                                                        "inputType": "",
                                                                                                        "displayName": "nantest",
                                                                                                        "description": "",
                                                                                                        "attribute": {
                                                                                                            "id": 16068918,
                                                                                                            "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                                                                                                            "modifiedDate": 1710226626662,
                                                                                                            "modifiedBy": "140800",
                                                                                                            "name": "nantest",
                                                                                                            "required": false,
                                                                                                            "inputType": "TextField",
                                                                                                            "validationExp": "",
                                                                                                            "options": [],
                                                                                                            "code": "nantest",
                                                                                                            "showInFrontend": false,
                                                                                                            "sortOrder": 0,
                                                                                                            "valueType": "String",
                                                                                                            "selectType": "NON"
                                                                                                        },
                                                                                                        "isSku": true,
                                                                                                        "detail": "",
                                                                                                        "placeholder": "",
                                                                                                        "required": true,
                                                                                                        "code": "nantest",
                                                                                                        "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                                                                                        "options": [],
                                                                                                        "attributeId": 16068918,
                                                                                                        "attributeName": "nantest<83289088>",
                                                                                                        "attributeNameV2": "nantest<16068918>",
                                                                                                        "attributeOptions": null
                                                                                                    }
                                                                                                },
                                                                                                {
                                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                                    "value": "true"
                                                                                                }
                                                                                            ],
                                                                                            "operator": "==",
                                                                                            "operationType": "simple"
                                                                                        }
                                                                                    ],
                                                                                    "operator": "AND"
                                                                                }
                                                                            },
                                                                            "outputs": [
                                                                                {
                                                                                    "id": "000402c6-6b82-4aec-c1e7-8b357d3e22b7",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupEnable,",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "afda92a4-eacd-4ae1-fc2c-d096389c0999",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Enable"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "9780ab6b-5c9a-4fe5-f14d-ab89310dc492",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "RecoverGroupDefaultValue",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "cd885dec-6dbb-42ea-8c8f-36d56abc57d5",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Value"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "120b4ebf-ce29-4ee2-8e69-fc58e3c505f0",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupHidden",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "d1a5685e-8f8a-4097-c804-ae8bd1ee0d3d",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Hidden"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "fccddac5-5ba1-4f21-8162-79365d3f0372",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupDisable",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "6e64a227-5db5-4b68-e0fb-c5a6d588007a",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302861,
                                                                                        "propertyName": "Enable"
                                                                                    }
                                                                                }
                                                                            ],
                                                                            "description": "_copy",
                                                                            "_id": "43f6e44a-6fb1-4e29-859c-a3040e412f17"
                                                                        },
                                                                        {
                                                                            "input": {
                                                                                "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
                                                                                "conditionType": "normal",
                                                                                "operation": {
                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                                                                                    "operations": [
                                                                                        {
                                                                                            "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                                                                            "operations": [
                                                                                                {
                                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                                                                                    "propertyName": "Enable",
                                                                                                    "attributeProfile": {
                                                                                                        "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                                        "_id": "83302866"
                                                                                                    },
                                                                                                    "skuAttributeId": "83289088",
                                                                                                    "skuAttribute": {
                                                                                                        "id": 83289088,
                                                                                                        "name": "",
                                                                                                        "inputType": "",
                                                                                                        "displayName": "nantest",
                                                                                                        "description": "",
                                                                                                        "attribute": {
                                                                                                            "id": 16068918,
                                                                                                            "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                                                                                                            "modifiedDate": 1710226626662,
                                                                                                            "modifiedBy": "140800",
                                                                                                            "name": "nantest",
                                                                                                            "required": false,
                                                                                                            "inputType": "TextField",
                                                                                                            "validationExp": "",
                                                                                                            "options": [],
                                                                                                            "code": "nantest",
                                                                                                            "showInFrontend": false,
                                                                                                            "sortOrder": 0,
                                                                                                            "valueType": "String",
                                                                                                            "selectType": "NON"
                                                                                                        },
                                                                                                        "isSku": true,
                                                                                                        "detail": "",
                                                                                                        "placeholder": "",
                                                                                                        "required": true,
                                                                                                        "code": "nantest",
                                                                                                        "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                                                                                        "options": [],
                                                                                                        "attributeId": 16068918,
                                                                                                        "attributeName": "nantest<83289088>",
                                                                                                        "attributeNameV2": "nantest<16068918>",
                                                                                                        "attributeOptions": null
                                                                                                    }
                                                                                                },
                                                                                                {
                                                                                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                                    "value": "true"
                                                                                                }
                                                                                            ],
                                                                                            "operator": "==",
                                                                                            "operationType": "simple"
                                                                                        }
                                                                                    ],
                                                                                    "operator": "AND"
                                                                                }
                                                                            },
                                                                            "outputs": [
                                                                                {
                                                                                    "id": "000402c6-6b82-4aec-c1e7-8b357d3e22b7",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupEnable,",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "afda92a4-eacd-4ae1-fc2c-d096389c0999",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Enable"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "9780ab6b-5c9a-4fe5-f14d-ab89310dc492",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "RecoverGroupDefaultValue",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "cd885dec-6dbb-42ea-8c8f-36d56abc57d5",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Value"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "120b4ebf-ce29-4ee2-8e69-fc58e3c505f0",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupHidden",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "d1a5685e-8f8a-4097-c804-ae8bd1ee0d3d",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302859,
                                                                                        "propertyName": "Hidden"
                                                                                    }
                                                                                },
                                                                                {
                                                                                    "id": "fccddac5-5ba1-4f21-8162-79365d3f0372",
                                                                                    "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                                                                                    "value": {
                                                                                        "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                                                        "value": "GroupDisable",
                                                                                        "type": "String"
                                                                                    },
                                                                                    "propertyPath": {
                                                                                        "id": "6e64a227-5db5-4b68-e0fb-c5a6d588007a",
                                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                                                                                        "entryLink": null,
                                                                                        "attributeProfile": {
                                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                            "_id": "83302860",
                                                                                            "name": "defaultProfile",
                                                                                            "code": "defaultProfile"
                                                                                        },
                                                                                        "attributeGroupCode": 83302861,
                                                                                        "propertyName": "Enable"
                                                                                    }
                                                                                }
                                                                            ],
                                                                            "description": "_copy_copy",
                                                                            "_id": "df7d562f-1f02-4bff-8b46-1afd4b2ecec5"
                                                                        }
                                                                    ],
                                                                    "inSkuAttributes": [
                                                                        {
                                                                            "id": 83289064,
                                                                            "name": "",
                                                                            "inputType": "",
                                                                            "displayName": "Puzzle Type",
                                                                            "description": "",
                                                                            "attribute": {
                                                                                "id": 240880,
                                                                                "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                                                                                "createdDate": 1513577841000,
                                                                                "createdBy": "699",
                                                                                "modifiedDate": 1698297799502,
                                                                                "modifiedBy": "699",
                                                                                "name": "Puzzle Type",
                                                                                "required": true,
                                                                                "inputType": "DropList",
                                                                                "validationExp": "",
                                                                                "options": [
                                                                                    {
                                                                                        "id": 240881,
                                                                                        "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                                                                                        "createdDate": 1513577841000,
                                                                                        "createdBy": "699",
                                                                                        "modifiedDate": 1513577841000,
                                                                                        "name": "Common",
                                                                                        "sortOrder": 0,
                                                                                        "imageUrl": "",
                                                                                        "value": "Common",
                                                                                        "displayValue": "Common",
                                                                                        "attributeId": 240880
                                                                                    },
                                                                                    {
                                                                                        "id": 240882,
                                                                                        "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                                                                                        "createdDate": 1513577841000,
                                                                                        "createdBy": "699",
                                                                                        "modifiedDate": 1513577841000,
                                                                                        "name": "Magnetic",
                                                                                        "sortOrder": 0,
                                                                                        "imageUrl": "",
                                                                                        "value": "Magnetic",
                                                                                        "displayValue": "Magnetic",
                                                                                        "attributeId": 240880
                                                                                    }
                                                                                ],
                                                                                "code": "Puzzle_type",
                                                                                "showInFrontend": true,
                                                                                "sortOrder": 0,
                                                                                "valueType": "String",
                                                                                "selectType": "SINGLE"
                                                                            },
                                                                            "isSku": true,
                                                                            "detail": "",
                                                                            "placeholder": "",
                                                                            "required": true,
                                                                            "code": "Puzzle_type",
                                                                            "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                                                            "attributeId": 240880,
                                                                            "attributeName": "Puzzle Type<83289064>",
                                                                            "attributeNameV2": "Puzzle Type<240880>",
                                                                        },
                                                                        {
                                                                            "id": 83289086,
                                                                            "name": "",
                                                                            "inputType": "",
                                                                            "displayName": "nantest是否需要贴纸",
                                                                            "description": "",
                                                                            "isSku": true,
                                                                            "detail": "",
                                                                            "placeholder": "",
                                                                            "required": true,
                                                                            "code": "nantest是否需要贴纸",
                                                                            "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                                                            "attributeId": 1857708,
                                                                            "attributeName": "nantest是否需要贴纸<83289086>",
                                                                            "attributeNameV2": "nantest是否需要贴纸<1857708>",
                                                                        }
                                                                    ],
                                                                    "inSkuAttributeIds": [
                                                                        83289064,
                                                                        83289086
                                                                    ],
                                                                    "outSkuAttributes": [],
                                                                    "outSkuAttributeIds": [],
                                                                    "description": "123123",
                                                                    "clazz": "com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayGroupValueMapping",
                                                                    "productId": 33248940,
                                                                    "outGroups": [
                                                                        {
                                                                            "_id": 83302859,
                                                                            "displayName": "defaultGroup",
                                                                            "profile": {
                                                                                "_id": "83302860",
                                                                                "code": "defaultProfile",
                                                                                "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                "name": "defaultProfile",
                                                                                "sort": 0,
                                                                                "productId": 33248940,
                                                                                "versionedAttribute": {
                                                                                    "_id": 83289042,
                                                                                    "clazz": "com.qpp.cgp.domain.product.attribute.VersionedProductAttribute",
                                                                                    "modifiedDate": 1715245433225,
                                                                                    "bomCompatibilityIds": [],
                                                                                    "version": 0
                                                                                }
                                                                            },
                                                                            "profileName": "defaultProfile",
                                                                            "core": "",
                                                                            "sort": 0
                                                                        },
                                                                        {
                                                                            "_id": 83302861,
                                                                            "displayName": "主profilegroup",
                                                                            "profile": {
                                                                                "_id": "83302860",
                                                                                "code": "defaultProfile",
                                                                                "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                                                "name": "defaultProfile",
                                                                                "sort": 0,
                                                                                "productId": 33248940,
                                                                                "versionedAttribute": {
                                                                                    "_id": 83289042,
                                                                                    "clazz": "com.qpp.cgp.domain.product.attribute.VersionedProductAttribute",
                                                                                    "modifiedDate": 1715245433225,
                                                                                    "bomCompatibilityIds": [],
                                                                                    "version": 0
                                                                                }
                                                                            },
                                                                            "profileName": "defaultProfile",
                                                                            "core": "",
                                                                            "sort": 1
                                                                        }
                                                                    ],
                                                                    "attributePropertyPath": {
                                                                        "attributeProfile": {
                                                                            "_id": "83302866",
                                                                            "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile"
                                                                        },
                                                                        "skuAttributeId": 83289087,
                                                                        "skuAttribute": {
                                                                            "id": 83289087,
                                                                            "name": "",
                                                                            "inputType": "",
                                                                            "displayName": "nantet",
                                                                            "description": "",
                                                                            "isSku": true,
                                                                            "detail": "",
                                                                            "placeholder": "",
                                                                            "required": true,
                                                                            "code": "nantet",
                                                                            "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                                                            "options": [],
                                                                            "attributeId": 49621893,
                                                                            "attributeName": "nantet<83289087>",
                                                                            "attributeNameV2": "nantet<49621893>",
                                                                            "attributeOptions": null
                                                                        },
                                                                        "propertyName": "Hidden",
                                                                        "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto"
                                                                    },
                                                                    "depends": [],
                                                                    "mappingLinks": [
                                                                        {
                                                                            "_id": "83289113",
                                                                            "linkName": "linkName",
                                                                            "clazz": "com.qpp.cgp.domain.attributecalculate.MappingLink",
                                                                            "productId": "33248940"
                                                                        }
                                                                    ],
                                                                    "attributeMappingDomain": {
                                                                        "productId": 33248940,
                                                                        "mappingLinks": [
                                                                            {
                                                                                "_id": "83289113",
                                                                                "linkName": "linkName",
                                                                                "clazz": "com.qpp.cgp.domain.attributecalculate.MappingLink",
                                                                                "productId": "33248940"
                                                                            }
                                                                        ],
                                                                        "propertyPath": {
                                                                            "attributeProfile": {
                                                                                "_id": "83302866",
                                                                                "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile"
                                                                            },
                                                                            "skuAttributeId": 83289087,
                                                                            "skuAttribute": {
                                                                                "id": 83289087,
                                                                                "name": "",
                                                                                "inputType": "",
                                                                                "displayName": "nantet",
                                                                                "description": "",
                                                                                "attribute": {
                                                                                    "id": 49621893,
                                                                                    "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                                                                                    "createdDate": 1691479339559,
                                                                                    "createdBy": "140800",
                                                                                    "modifiedDate": 1710226500540,
                                                                                    "modifiedBy": "140800",
                                                                                    "name": "nantet",
                                                                                    "required": false,
                                                                                    "inputType": "TextField",
                                                                                    "validationExp": "",
                                                                                    "options": [],
                                                                                    "code": "nantet",
                                                                                    "showInFrontend": false,
                                                                                    "sortOrder": 0,
                                                                                    "valueType": "String",
                                                                                    "selectType": "NON"
                                                                                },
                                                                                "isSku": true,
                                                                                "detail": "",
                                                                                "placeholder": "",
                                                                                "required": true,
                                                                                "code": "nantet",
                                                                                "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                                                                "options": [],
                                                                                "attributeId": 49621893,
                                                                                "attributeName": "nantet<83289087>",
                                                                                "attributeNameV2": "nantet<49621893>",
                                                                                "attributeOptions": null
                                                                            },
                                                                            "propertyName": "Hidden",
                                                                            "clazz": "com.qpp.cgp.domain.attributecalculate.PropertyPath"
                                                                        },
                                                                        "depends": [],
                                                                        "versionedAttribute": {
                                                                            "clazz": "com.qpp.cgp.domain.product.attribute.VersionedProductAttribute",
                                                                            "_id": "83289042"
                                                                        },
                                                                        "_id": null
                                                                    },
                                                                    "versionedAttribute": {
                                                                        "_id": 83289042,
                                                                        "clazz": "com.qpp.cgp.domain.product.attribute.VersionedProductAttribute"
                                                                    }
                                                                };
                                */
                                /*
                                                                win.refreshData(data)
                                */

                            }
                        },
                        {
                            xtype: 'button',
                            text: i18n.getKey('refresh'),
                            iconCls: 'icon_refresh',
                            handler: function (btn) {
                                var panel = btn.ownerCt.ownerCt;
                                var grid = panel.items.items[0];
                                grid.store.load();
                            }
                        }],
                    title: '<font>' + i18n.getKey('条件单向分组映射') + '</font>',
                    columns: [
                        {
                            dataIndex: 'executeCondition',
                            sortable: false,
                            width: 300,
                            xtype: 'componentcolumn',
                            text: i18n.getKey('映射执行条件'),
                            renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                                var grid = gridView.ownerCt;
                                if ((value.executeAttributeInput && value.executeAttributeInput.operation.operations.length > 0) ||
                                    value.executeProfileItemIds.length > 0 ||
                                    value.executeAttributeInput.conditionType == 'custom') {
                                    return {
                                        xtype: 'displayfield',
                                        value: '<a href="#")>查看执行条件</a>',
                                        listeners: {
                                            render: function (display) {
                                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                ela.on("click", function () {
                                                    var controller = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller');
                                                    //controller.checkCondition(value, grid.skuAttributeStore, grid.productId);
                                                    controller.checkConditionV2(value, grid.ownerCt.skuAttributeStore, grid.ownerCt.productId);
                                                });
                                            }
                                        }
                                    };

                                } else {
                                    return {
                                        xtype: 'displayfield',
                                        value: '<font color="green">无条件执行</font>'
                                    };
                                }
                            }
                        },
                    ]
                });
                var enableOptionTab = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.multidiscreteattributeenableoptionmapping.view.EnableOptionMappingPanel', {
                    productId: productId,
                    skuAttributeStore: skuAttributeStore
                });
                containerPanel.add([grid, grid6, grid2, grid3, grid4, grid5, enableOptionTab]);
                containerPanel.setActiveTab(grid);
                if (activeTab) {
                    const activeTabGather = {
                        '单向条件属性映射': grid,
                        '固定值单向属性映射': grid2,
                        '计算值单向属性映射': grid3,
                        '自定义属性计算值映射': grid4,
                        '表达式单向属性映射': grid5,
                        '单向条件分组映射': grid6,
                        '可用属性选项值映射': enableOptionTab,
                    };
                    containerPanel.setActiveTab(activeTabGather[activeTab]);
                }
            },
            single: true,//只执行一次
        }
    });
})
