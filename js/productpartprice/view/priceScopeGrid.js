/**
 * @author xiu
 * @date 2023/8/25
 */
Ext.Loader.syncRequire([
    'CGP.productpartprice.view.priceScopeGridPage',
    'CGP.productpartprice.view.priceScopeEdit',
    'CGP.productpartprice.view.customConditionPanel'
])
Ext.define('CGP.productpartprice.view.priceScopeGrid', {
    extend: 'CGP.productpartprice.view.priceScopeGridPage',
    alias: 'widget.priceScopeGrid',
    title: '价格列表',
    data: null,
    record: null,
    initComponent: function () {
        const me = this,
            {record} = me,
            controller = Ext.create('CGP.productpartprice.controller.Controller'),
            {productId, priceConfigId, attributeVersionId} = controller,
            selectId = record.get('_id'),
            partAttributeCodes = record.get('partAttributeCodes'),
            conditionStrategyType = record.get('conditionStrategyType'),
            priceConfigUrl = adminPath + 'api/productPriceConfigStrategys/' + priceConfigId,
            priceConfigData = controller.getQuery(priceConfigUrl),
            attributePreProcessConfigs = priceConfigData?.attributePreProcessConfigs,
            attribute = controller.getSkuAttribute(productId),
            contentAttributeStore = controller.getComplexConditionInfo(productId),
            filterContentAttributeStore = controller.filterProcessConfigsAttributeId(attributePreProcessConfigs, contentAttributeStore),
            partIsSimple = conditionStrategyType !== 'com.qpp.cgp.domain.pricing.newconfig.condition.ComplexConditionStrategy';


        var conditionArray = [],
            simpleFilterCfgArray = [],
            complexFilterCfgArray = [{
                xtype: 'customconditionpanelv2',
                itemId: 'complexCondition',
                name: 'complexCondition',
                isAllowBlank: true,
                margin: '10 10 5 10',
                height: 150,
                width: 800,
                priceConfigData: priceConfigData,
                diyGetValue: function () {
                    const me = this;
                    return me.getValue();
                },
                contentAttributeStore: filterContentAttributeStore,
            }]

        me.store = Ext.create('CGP.productpartprice.store.PriceScopeStore', {
            params: {
                filter: Ext.JSON.encode([{
                    "name": "pricingTablePart._id",
                    "value": +selectId,
                    "type": "number"
                }])
            }
        })

        partAttributeCodes.forEach(item => {
            attribute.forEach(attributeItem => {
               /* if (item === 'P_Product_Stock') {
                    item = 'P_Stock'
                }*/
                item === attributeItem.code && conditionArray.push(attributeItem);
            })
        })

        conditionArray.forEach(item => {
            var {code, attribute} = item,
                conditionCode = code

            // 根据价格策略判断是否存在修改属性类型
            if (!Ext.isEmpty(attributePreProcessConfigs)) {
                attributePreProcessConfigs.forEach(attributeItem => {
                    const {attributeCode, valueType} = attributeItem;
                    (conditionCode === attributeCode) && (item.attribute.valueType = valueType);
                })
            }

            simpleFilterCfgArray.push(
                {
                    xtype: 'conditionComp',
                    name: code,
                    itemId: code,
                    data: item,
                    attributeCode: conditionCode,
                    width: 650,
                    defaults: {
                        margin: '0 0 5 10',
                        width: 80
                    },
                },
            )
        })

        const checkController = Ext.clone(simpleFilterCfgArray),
            conditionHide = (partIsSimple && !simpleFilterCfgArray.length) || !conditionStrategyType;

        me.config = {
            block: me.block,
            filterCfg: {
                border: false,
                minHeight: 100,
                maxHeight: 250,
                layout: 'vbox',
                hidden: conditionHide,
                fieldDefaults: {},
                defaults: {},
                items: partIsSimple ? simpleFilterCfgArray : complexFilterCfgArray,
                getQuery: function () {
                    var btn = this,
                        items = btn.items.items,
                        result = [],
                        returnData = [
                            {
                                name: 'pricingTablePart._id',
                                type: 'number',
                                value: selectId
                            },
                        ],
                        conditionFilterType = {};

                    if (partIsSimple) {
                        items.forEach(item => {
                            var getValue = item.diyGetValue && item.diyGetValue(),
                                attributeValue = getValue?.attributeValue,
                                isPush = true;
                            if (attributeValue?.clazz === 'com.qpp.cgp.domain.pricing.newconfig.condition.value.NumberSectionValue') {
                                isPush = !!attributeValue?.to;
                            } else {
                                var value = attributeValue?.value || attributeValue?.values;
                                if (Ext.isArray(value)) {
                                    (value.length <= 1) && (isPush = !!value[0]);
                                } else {
                                    isPush = !!value;
                                }
                            }
                            isPush && result.push(item.diyGetValue())
                        })

                        conditionFilterType = {
                            name: 'condition',
                            type: 'com.qpp.cgp.domain.pricing.newconfig.condition.AndOperatorConditionStrategy',
                            value: JSON.stringify({
                                "singleAttributePredicates": result,
                                "clazz": "com.qpp.cgp.domain.pricing.newconfig.condition.AndOperatorConditionStrategy"
                            })
                        }

                        result.length && returnData.push(conditionFilterType);
                    } else {
                        items.forEach(item => {
                            if (item.diyGetValue) {
                                result = item.diyGetValue && item.diyGetValue();
                                result.ast = result.ast?.body[0]?.expression;
                                result.clazz = 'com.qpp.cgp.domain.pricing.newconfig.condition.expression.JsExpression';
                            }
                        })

                        !Ext.Object.isEmpty(result) && (conditionFilterType = {
                            name: 'condition',
                            type: 'com.qpp.cgp.domain.pricing.newconfig.condition.ComplexConditionStrategy',
                            value: JSON.stringify({
                                "expression": result,
                                "clazz": "com.qpp.cgp.domain.pricing.newconfig.condition.ComplexConditionStrategy"
                            })
                        })

                        result.ast && returnData.push(conditionFilterType);
                    }

                    return returnData;
                },
            },
            tbarCfg: {
                disabledButtons: ['clear', 'config', 'help', 'export', 'read'],
                hiddenButtons: ['clear', 'config', 'help', 'export', 'read'],
                btnImport: {
                    disabled: !partIsSimple,
                    handler: function (btn) {
                        const grid = btn.ownerCt.ownerCt,
                            tabPanel = grid.ownerCt,
                            page = tabPanel.ownerCt.ownerCt,
                            leftGrid = page.getComponent('leftGrid');

                        Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            title: i18n.getKey('表格导入'),
                            layout: 'fit',
                            width: 520,
                            height: 210,
                            items: [
                                {
                                    xtype: 'form',
                                    itemId: 'form',
                                    defaults: {
                                        margin: 10,
                                        width: 500
                                    },
                                    items: [
                                        {
                                            xtype: 'combo',
                                            fieldLabel: i18n.getKey('类型'),
                                            itemId: 'priceType',
                                            name: 'priceType',
                                            editable: false,
                                            isLike: false,
                                            allowBlank: false,
                                            valueField: 'key',
                                            displayField: 'value',
                                            width: 335,
                                            value: 'BASE',
                                            store: {
                                                fields: ['key', 'value'],
                                                data: [
                                                    {
                                                        key: 'BASE',
                                                        value: '产品基本价格'
                                                    },
                                                    {
                                                        key: 'OTHER',
                                                        value: '产品其他组成价格'
                                                    }
                                                ]
                                            }
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',

                                            items: [
                                                {
                                                    xtype: 'uxfilefield',
                                                    itemId: 'primaryTable',
                                                    name: 'primaryTable',
                                                    allowBlank: false,
                                                    autoScroll: true,
                                                    enableKeyEvents: true,
                                                    buttonText: i18n.getKey('choice'),
                                                    fieldLabel: i18n.getKey('主表'),
                                                    listeners: {
                                                        change: function (data, value) {
                                                            var fileDom = data.getEl().down('input[type=file]');
                                                            var files = fileDom.dom.files;
                                                            var fileHeight = '30';
                                                            if (files.length > 1) {
                                                                fileHeight = files.length * 30;
                                                                data.setHeight(fileHeight);
                                                            } else {
                                                                data.setHeight(fileHeight);
                                                            }
                                                        }
                                                    },
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'upload',
                                                    text: i18n.getKey('下载模板'),
                                                    margin: '2 0 0 50',
                                                    handler: function (btn) {
                                                        const form = btn.ownerCt.ownerCt,
                                                            priceType = form.getComponent('priceType'),
                                                            value = priceType.getValue();

                                                        const hrefGather = {
                                                            BASE: {
                                                                href: path + 'js/productpartprice/file/產品本身默認價格.xls',
                                                                download: '產品本身默認價格.xls'
                                                            },
                                                            OTHER:
                                                                {
                                                                    href: path + 'js/productpartprice/file/產品物料默認價格.xls',
                                                                    download: '產品物料默認價格.xls'
                                                                },
                                                        };


                                                        // 创建一个隐藏的<a>元素
                                                        var link = document.createElement('a');
                                                        link.style.display = 'none';
                                                        document.body.appendChild(link);

                                                        // 设置<a>元素的属性
                                                        link.href = hrefGather[value]['href'];
                                                        link.download = hrefGather[value]['download'];

                                                        // 模拟点击<a>元素进行下载
                                                        link.click();

                                                        // 移除<a>元素
                                                        document.body.removeChild(link);
                                                    }
                                                },
                                            ]
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            items: [
                                                {
                                                    xtype: 'uxfilefield',
                                                    itemId: 'additionalTable',
                                                    name: 'additionalTable',
                                                    autoScroll: true,
                                                    enableKeyEvents: true,
                                                    buttonText: i18n.getKey('choice'),
                                                    fieldLabel: i18n.getKey('附加表'),
                                                    listeners: {
                                                        change: function (data, value) {
                                                            var fileDom = data.getEl().down('input[type=file]');
                                                            var files = fileDom.dom.files;
                                                            var fileHeight = '30';
                                                            if (files.length > 1) {
                                                                fileHeight = files.length * 30;
                                                                data.setHeight(fileHeight);
                                                            } else {
                                                                data.setHeight(fileHeight);
                                                            }
                                                        }
                                                    },
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'upload',
                                                    text: i18n.getKey('下载模板'),
                                                    margin: '2 0 0 50',
                                                    handler: function (btn) {
                                                        const form = btn.ownerCt.ownerCt,
                                                            priceType = form.getComponent('priceType'),
                                                            value = priceType.getValue();

                                                        const hrefGather = {
                                                            BASE: {
                                                                href: path + 'js/productpartprice/file/產品本身多加價格.xls',
                                                                download: '產品本身多加價格.xls'
                                                            },
                                                            OTHER:
                                                                {
                                                                    href: path + 'js/productpartprice/file/產品物料多加價格.xls',
                                                                    download: '產品物料多加價格.xls'
                                                                },
                                                        };


                                                        // 创建一个隐藏的<a>元素
                                                        var link = document.createElement('a');
                                                        link.style.display = 'none';
                                                        document.body.appendChild(link);

                                                        // 设置<a>元素的属性
                                                        link.href = hrefGather[value]['href'];
                                                        link.download = hrefGather[value]['download'];

                                                        // 模拟点击<a>元素进行下载
                                                        link.click();

                                                        // 移除<a>元素
                                                        document.body.removeChild(link);
                                                    }
                                                },
                                            ]
                                        },
                                    ]
                                }
                            ],
                            bbar: {
                                xtype: 'bottomtoolbar',
                                saveBtnCfg: {
                                    handler: function (btn) {
                                        const win = btn.ownerCt.ownerCt,
                                            form = win.getComponent('form'),
                                            priceType = form.getComponent('priceType').getValue(),
                                            formValue = form.getForm(),
                                            url = adminPath + 'api/' + selectId + '/partItemPricingTableSettings/importExcel/v2?type=' + priceType;

                                        JSSetLoading(true);
                                        formValue.submit({
                                            url: url,
                                            method: 'POST',
                                            success: function (form, action) {
                                                grid.store.load();
                                                win.close();

                                                // 删除掉整个tabPanel 触发left栏的选择方法重新渲染tabPanel
                                                setTimeout(() => {
                                                    leftGrid.store.load({
                                                        callback: function () {
                                                            tabPanel.removeAll();
                                                            leftGrid.getSelectionModel().select(record?.index);
                                                            Ext.Msg.alert('提示', '导入成功!');
                                                        }
                                                    });
                                                    JSSetLoading(false);
                                                }, 2000)
                                            },
                                            failure: function (form, action) {
                                                JSSetLoading(false);
                                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey(action?.response?.data?.errorParams?.errorMsg || '导入失败!'));
                                            }
                                        });
                                    }
                                }
                            }
                        }).show();
                    }
                },
                btnCreate: {
                    handler: function () {
                        const tabPanel = me.ownerCt,
                            oldPanel = tabPanel.getComponent('priceScopeEdit'),
                            editPanel = Ext.create('CGP.productpartprice.view.priceScopeEdit', {
                                title: '新建_属性匹配条件价格表<物料附加卡牌张数价格>',
                                itemId: 'priceScopeEdit',
                                conditionArray: conditionArray,
                                store: me.store,
                                record: me.record
                            });

                        oldPanel && tabPanel.remove(oldPanel);
                        tabPanel.setActiveTab(tabPanel.add(editPanel));
                    }
                },
                btnDelete: {
                    handler: function (btn) {
                        var dataId = [];
                        const selectedData = me.grid.getSelectionModel().getSelection();
                        selectedData.forEach(item => dataId.push(item?.data?._id));
                        if (!dataId.length) {
                            Ext.Msg.alert('提示', '请选择一条数据!');
                        } else {
                            Ext.Msg.confirm('提示', '确定删除？', function (selector) {
                                if (selector === 'yes') {
                                    // 待请求
                                    dataId.forEach(item => {
                                        var url = adminPath + 'api/partItemPricingTableSettings/' + item;
                                        controller.deleteQuery(url,function (){
                                            me.store.load();
                                        });
                                    })

                                    JSSetLoading(true);
                                    setTimeout(() => {
                                        const tabPanel = me,
                                            page = tabPanel.ownerCt.ownerCt,
                                            leftGrid = page.getComponent('leftGrid');
                                        leftGrid.store.load({
                                            callback: function () {
                                                tabPanel.removeAll();
                                                leftGrid.getSelectionModel().select(me.record?.index);
                                            }
                                        });
                                        JSSetLoading(false);
                                    }, 2000)
                                }
                            });
                        }
                    }
                },
                btnExport: {
                    hidden: false,
                    iconCls: 'icon_test',
                    text: i18n.getKey('测试'),
                    disabled: !partIsSimple,
                    handler: function () {
                        Ext.create('Ext.window.Window', {
                            layout: 'fit',
                            modal: true,
                            constrain: true,
                            title: i18n.getKey('计价单part测试'),
                            items: [
                                {
                                    xtype: 'errorstrickform',
                                    itemId: 'form',
                                    defaults: {
                                        margin: '10 25 5 25',
                                        allowBlank: false
                                    },
                                    layout: 'vbox',
                                    items: [
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            name: 'propertyModelId',
                                            itemId: 'propertyModelId',
                                            diyGetValue: function () {
                                                const me = this,
                                                    propertyModelId = me.getComponent('propertyModelId');
                                                return propertyModelId.getValue();
                                            },
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: i18n.getKey('propertyModelId'),
                                                    allowBlank: false,
                                                    name: 'propertyModelId',
                                                    itemId: 'propertyModelId',
                                                },
                                                {
                                                    xtype: 'button',
                                                    text: '<font style="text-decoration: none;color:blue">' + i18n.getKey('获取propertyModelId') + '</font>',
                                                    tooltip: '跳转至验证产品属性配置表单',
                                                    componentCls: "btnOnlyIcon",
                                                    handler: function () {
                                                        const controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                                            {productId, priceConfigId, attributeVersionId} = controller;

                                                        JSOpen({
                                                            id: 'CGPPlaceOrderpage',
                                                            url: path + "partials/product/VerifyProductAttributeConfigByAttrVersion.html" +
                                                                "?productId=" + productId +
                                                                '&access_token=' + Ext.util.Cookies.get('token') +
                                                                '&attrVersion=' + attributeVersionId,
                                                            title: i18n.getKey('验证产品属性配置表单'),
                                                            refresh: true
                                                        })
                                                    }
                                                },
                                            ]
                                        },
                                        {
                                            xtype: 'textfield',
                                            hidden: true,
                                            fieldLabel: i18n.getKey('partId'),
                                            name: 'partId',
                                            itemId: 'partId',
                                            value: selectId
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
                                            {partId, propertyModelId} = value,
                                            url = adminPath + `api/pricingTableParts/${partId}/testGenerateTable`,
                                            result = {
                                                "productId": productId,
                                                "propertyModelId": propertyModelId
                                            };

                                        attributeVersionId && (result['versionedAttributeId'] = attributeVersionId);

                                        if (form.isValid()) {
                                            controller.asyncEditQuery(url, result, false, function (require, success, response) {
                                                if (success) {
                                                    var responseText = Ext.JSON.decode(response.responseText);
                                                    if (responseText.success) {
                                                        controller.createTestResultWindow(responseText.data, 'singlePart');
                                                        win.close();
                                                    }
                                                }
                                            }, true)
                                        }
                                        win.close();
                                    }
                                }
                            },
                        }).show();
                    }
                }
            },
            gridCfg: {
                store: me.store,
                editActionHandler: function (view, rowIndex, colIndex, object, event, record, dom) {
                    const tabPanel = me.ownerCt,
                        data = record.data,
                        oldPanel = tabPanel.getComponent('priceScopeEdit'),
                        editPanel = Ext.create('CGP.productpartprice.view.priceScopeEdit', {
                            title: '编辑_属性匹配条件价格表',
                            itemId: 'priceScopeEdit',
                            data: data,
                            conditionArray: conditionArray,
                            store: me.store,
                            record: me.record
                        });

                    oldPanel && tabPanel.remove(oldPanel);
                    tabPanel.setActiveTab(tabPanel.add(editPanel));
                },
                deleteActionHandler: function (view, rowIndex, colIndex, object, event, record, dom) {
                    const id = record.get('_id'),
                        url = adminPath + 'api/partItemPricingTableSettings/' + id;
                    Ext.Msg.confirm('提示', '确定删除？', function (selector) {
                        if (selector === 'yes') {
                            // 待请求
                            controller.deleteQuery(url,function (){
                                me.store.load();
                            });

                            JSSetLoading(true);
                            setTimeout(() => {
                                const tabPanel = me,
                                    page = tabPanel.ownerCt.ownerCt,
                                    leftGrid = page.getComponent('leftGrid');
                                leftGrid.store.load({
                                    callback: function () {
                                        tabPanel.removeAll();
                                        leftGrid.getSelectionModel().select(me.record?.index);
                                    }
                                });
                                JSSetLoading(false);
                            }, 2000)
                        }
                    });
                },
                columns: [
                    {
                        text: i18n.getKey('匹配条件'),
                        minWidth: 600,
                        dataIndex: 'condition',
                        hidden: conditionHide,
                        renderer: function (value, metadata, record) {
                            if (value) {
                                if (partIsSimple) {
                                    var ind = 1,
                                        array = [];
                                    checkController.forEach((controllerItem, index) => {
                                        var setData = {},
                                            data = value?.singleAttributePredicates;

                                        data?.forEach(item => {
                                            if (controllerItem?.attributeCode === item?.attributeCode) {
                                                setData = item;
                                            }
                                        })

                                        array.push(controller.transitionConditionInfo(controllerItem, setData));
                                    })
                                    const result = array.reduce((m, key, index) => {
                                        if (key) {
                                            var newIndex = ind++;
                                            if (key === array[array.length - 1]) {
                                                m += `<br>${key}<br><br>`
                                            } else {
                                                m += `<br>${key};<br><br>`
                                            }
                                        }
                                        return m;
                                    }, '');
                                    return JSAutoWordWrapStr(result);
                                } else {
                                    const source = value?.expression.source;
                                    return JSAutoWordWrapStr(source);
                                }
                            }
                        }
                    },
                    {
                        text: i18n.getKey('价格表'),
                        width: 300,
                        xtype: 'atagcolumn',
                        dataIndex: 'qtyPricingTableItems',
                        getDisplayName: function (value) {
                            return '<a href="#">' + i18n.getKey('check') + '</a>'
                        },
                        clickHandler: function (value, metadata, record) {
                            Ext.create('Ext.window.Window', {
                                width: 800,
                                minHeight: 300,
                                maxHeight: 600,
                                modal: true,
                                constrain: true,
                                layout: 'fit',
                                title: i18n.getKey('查看_价格表'),
                                items: [
                                    {
                                        xtype: 'grid',
                                        allowBlank: true,
                                        name: 'imageSizeLimits',
                                        itemId: 'imageSizeLimits',
                                        store: {
                                            fields: ['from', 'to', 'price', 'description'],
                                            data: value
                                        },
                                        columns: [
                                            {
                                                xtype: 'rownumberer',
                                                tdCls: 'vertical-middle',
                                                width: 45
                                            },
                                            {
                                                width: 120,
                                                dataIndex: 'from',
                                                text: i18n.getKey('区间最小数量'),
                                            },
                                            {
                                                width: 120,
                                                dataIndex: 'to',
                                                text: i18n.getKey('区间最大数量'),
                                                renderer: function (value) {
                                                    return value || '+ ∞';
                                                }
                                            },
                                            {
                                                width: 120,
                                                dataIndex: 'price',
                                                text: i18n.getKey('价格'),
                                            },
                                            {
                                                flex: 1,
                                                dataIndex: 'description',
                                                text: i18n.getKey('描述'),
                                            },
                                        ]
                                    }
                                ],
                                bbar: {
                                    xtype: 'bottomtoolbar',
                                    saveBtnCfg: {
                                        text: i18n.getKey('确定'),
                                        handler: function (btn) {
                                            const win = btn.ownerCt.ownerCt;
                                            win.close();
                                        }
                                    },
                                    cancelBtnCfg: {
                                        hidden: true
                                    }
                                }
                            }).show();
                        },
                    },
                    {
                        text: i18n.getKey('备注'),
                        flex: 1,
                        dataIndex: 'description',
                        sortable: true
                    },
                ]
            },
        }
        me.callParent();
        me.listeners = {
            afterrender: function (comp) {
                comp.diySetValue(comp.data);
            }
        }
    },
    constructor: function (config) {
        const me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
    diySetValue: function (data) {
        const me = this;
        me.store.proxy.data = data || [];
        me.store.load();
    },
})