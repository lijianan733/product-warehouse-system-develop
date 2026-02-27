/**
 * @author xiu
 * @date 2023/8/26
 */
Ext.Loader.syncRequire([
    'CGP.productpartprice.view.conditionComp',
    'CGP.productpartprice.view.customConditionPanel',
])
Ext.define('CGP.productpartprice.view.priceScopeEdit', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.priceScopeEdit',
    closable: true,
    autoScroll: true,
    layout: 'fit',
    data: null,
    store: null,
    record: null,
    conditionArray: null,
    initComponent: function () {
        const me = this,
            {record} = me,
            simpleArray = [],
            controller = Ext.create('CGP.productpartprice.controller.Controller'),
            {productId, priceConfigId} = controller,
            skuAttribute = controller.getSkuAttribute(productId),
            pricingTablePartId = record.get('_id'),
            conditionStrategyType = record.get('conditionStrategyType'),
            priceConfigUrl = adminPath + 'api/productPriceConfigStrategys/' + priceConfigId,
            priceConfigData = controller.getQuery(priceConfigUrl),
            attributePreProcessConfigs = priceConfigData?.attributePreProcessConfigs,
            contentAttributeStore = controller.getComplexConditionInfo(productId),
            filterContentAttributeStore = controller.filterProcessConfigsAttributeId(attributePreProcessConfigs, contentAttributeStore),
            partIsSimple = conditionStrategyType !== 'com.qpp.cgp.domain.pricing.newconfig.condition.ComplexConditionStrategy',
            partItemPricingUrl = adminPath + 'api/partItemPricingTableSettings?filter=[{"name":"pricingTablePart._id","type":"number","value":' + pricingTablePartId + '}]&page=1&start=0&limit=1000';

        // 禁用转换条件
        const isDisabledChangeCondition = !!conditionStrategyType;

        function createConditionComp(item) {
            const {code, id, attribute} = item;
            // 根据价格策略判断是否存在修改属性类型
            if (!Ext.isEmpty(attributePreProcessConfigs)) {
                attributePreProcessConfigs.forEach(attributeItem => {
                    const {attributeCode, valueType} = attributeItem;
                    (code === attributeCode) && (item.attribute.valueType = valueType);
                })
            }

            return {
                xtype: 'fieldcontainer',
                tagId: id,
                name: code,
                itemId: code,
                diySetValue: function (data) {
                    const me = this,
                        conditionComp = me.getComponent(code);
                    conditionComp.diySetValue(data);
                },
                diyGetValue: function () {
                    const me = this,
                        conditionComp = me.getComponent(code);
                    return conditionComp && conditionComp.diyGetValue();
                },
                layout: 'hbox',
                items: [
                    {
                        xtype: 'conditionComp',
                        name: code,
                        itemId: code,
                        data: item,
                        width: 650,
                    },
                    {
                        xtype: 'button',
                        iconCls: 'icon_error',
                        componentCls: "btnOnlyIcon",
                        itemId: 'switch',
                        name: 'switch',
                        height: '100%',
                        margin: '10 0 0 0',
                        isFilter: false,
                        recordClick: false, //记录点击
                        tooltip: '删除',
                        handler: function (btn) {
                            const contaniner = btn.ownerCt.ownerCt,
                                conditionComp = contaniner.getComponent(code);
                            contaniner.remove(conditionComp);
                        }
                    }
                ]
            }
        }

        me.tbar = [
            {
                xtype: 'button',
                itemId: 'save',
                width: 80,
                iconCls: 'icon_save',
                text: i18n.getKey('保存'),
                allSimple: function (url, data, id, leftGrid, panel) {
                    const tabPanel = panel.ownerCt;
                    controller.asyncEditQuery(url, data, !!id, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                panel.close();
                                panel.store.load();

                                // 删除掉整个tabPanel 触发left栏的选择方法重新渲染tabPanel
                                JSSetLoading(true);
                                setTimeout(() => {
                                    leftGrid.store.load({
                                        callback: function () {
                                            tabPanel.removeAll();
                                            // priceScope.refreshData(record);
                                            leftGrid.getSelectionModel().select(record?.index);
                                        }
                                    });
                                    JSSetLoading(false);
                                }, 2000)
                            }
                        }
                    }, true);
                },
                onlyComplex: function (url, data, editId, leftGrid, panel) {
                    var me = this,
                        newData = [],
                        changeUrl = adminPath + 'api/partItemPricingTableSettings/batchUpdateCondition',
                        partItemPricing = controller.getQuery(partItemPricingUrl),
                        simpleItem = controller.getSimpleItem(partItemPricing);

                    // 取出id与条件进行转换
                    simpleItem?.forEach(item => {
                        var conditionArray = [],
                            {id, condition} = item,
                            attributeInfo = filterContentAttributeStore.proxy.data,
                            singleAttributePredicates = condition?.singleAttributePredicates;

                        // 过滤掉本次编辑的价格表
                        if (id !== editId) {

                            singleAttributePredicates?.forEach(attributeItem => {
                                var result = '',
                                    {attributeCode, attributeValue, operator} = attributeItem;
                                if (attributeCode) {
                                    const {
                                        options,
                                        valueType,
                                        selectType,
                                    } = controller.getAttributeType(attributeCode, attributeInfo);

                                    result = controller.getSimpleConditionStr({
                                        options,
                                        operator,
                                        valueType,
                                        selectType,
                                        attributeCode,
                                        attributeValue,
                                    });
                                    conditionArray.push(result);
                                }
                            });

                            // 连接条件转换string后的结果
                            const source = conditionArray.reduce((acc, cur, index) => {
                                    return (index > 0) ? (acc + ' && ' + cur) : (cur);
                                }, ''),
                                ast = controller.getAstData(source);

                            item.condition = {
                                expression: {
                                    source: source,
                                    ast: ast,
                                    clazz: "com.qpp.cgp.domain.pricing.newconfig.condition.expression.JsExpression"
                                },
                                clazz: "com.qpp.cgp.domain.pricing.newconfig.condition.ComplexConditionStrategy"
                            };
                            newData.push(item);
                        }
                    });


                    if (partIsSimple && newData.length) {
                        const length = JSCreateFont('blue', true, newData.length),
                            protect = JSCreateFont('white', true, '(转换后将无法撤销)'),
                            complexText = JSCreateFont('green', true, '复杂条件');
                        Ext.Msg.confirm(`提示${protect}`, `该Part存在${length}条简单价格表,<br>是否将其转换为${complexText}?`,
                            function (selector) {
                                if (selector === 'yes') {
                                    // 请求(简单条件 转 复杂条件)
                                    controller.asyncEditQuery(changeUrl, newData, true, function (require, success, response) {
                                        if (success) {
                                            me.allSimple(url, data, editId, leftGrid, panel);
                                        }
                                    }, false);
                                }
                            })
                    } else {
                        me.allSimple(url, data, editId, leftGrid, panel);
                    }
                },
                handler: function (btn) {
                    const panel = btn.ownerCt.ownerCt,
                        tabPanel = panel.ownerCt,
                        page = tabPanel.ownerCt,
                        leftGrid = page.getComponent('leftGrid'),
                        priceScope = page.getComponent('priceScope'),
                        form = panel.getComponent('form'),
                        condition = form.getComponent('condition'),
                        {isSimple} = condition,
                        id = me.data?._id,
                        data = panel.diyGetValue(),
                        url = adminPath + 'api/partItemPricingTableSettings' + (id ? ('/' + id) : '');


                    if (isSimple) {
                        btn.allSimple(url, data, id, leftGrid, panel);
                    } else {
                        btn.onlyComplex(url, data, id, leftGrid, panel);
                    }
                }
            },
        ]
        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '15 0 15 20',
                },
                autoScroll: true,
                items: [
                    {
                        xtype: 'textfield',
                        itemId: '_id',
                        name: '_id',
                        hidden: true,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'textarea',
                        itemId: 'description',
                        name: 'description',
                        width: 600,
                        labelWidth: 60,
                        fieldLabel: i18n.getKey('备注'),
                    },
                    {
                        xtype: 'textfield',
                        itemId: 'clazz',
                        name: 'clazz',
                        hidden: true,
                        fieldLabel: i18n.getKey('clazz'),
                        diyGetValue: function () {
                            return 'com.qpp.cgp.domain.pricing.newconfig.part.PartItemPricingTableSetting'
                        }
                    },
                    {
                        xtype: 'numberfield',
                        itemId: 'pricingTablePart',
                        name: 'pricingTablePart',
                        hidden: true,
                        value: pricingTablePartId,
                        diyGetValue: function () {
                            const me = this;
                            return {
                                "_id": me.getValue(),
                                "clazz": "com.qpp.cgp.domain.pricing.newconfig.part.PricingTablePart",
                            }
                        },
                        diySetValue: function (data) {
                            const me = this;
                            me.setValue(pricingTablePartId);
                        }
                    },
                    {
                        xtype: 'uxfieldset',
                        width: 800,
                        height: partIsSimple ? 'auto' : 320,
                        name: 'condition',
                        itemId: 'condition',
                        isSimple: true,
                        autoScroll: false,
                        setButtonText: function (isSimple, comp) {
                            const me = this,
                                titleTag = '属性匹配条件' + (isSimple ? '<简单>' : '<复杂>'),
                                toolTipText = '切换_属性匹配条件' + (isSimple ? '<复杂>' : '<简单>'),
                                simple = comp.getComponent('simple'),
                                complex = comp.getComponent('complex'),
                                extraButtons = comp.legend,
                                icon_grid = extraButtons.getComponent('icon_grid'),
                                icon_switch_type = extraButtons.getComponent('icon_switch_type')
                            ;

                            comp.setTitle(titleTag);
                            simple.setVisible(isSimple);
                            complex.setVisible(!isSimple);
                            icon_grid.setVisible(isSimple);
                            icon_switch_type.setTooltip(toolTipText);


                            if (!isSimple) {
                                const conditionArray = [],
                                    simpleValue = simple.diyGetValue(),
                                    attributeInfo = filterContentAttributeStore.proxy.data,
                                    {singleAttributePredicates} = simpleValue;

                                if (singleAttributePredicates.length) {
                                    // 获取到简单条件的get 并转换为复杂条件
                                    singleAttributePredicates?.forEach(attributeItem => {
                                        var result = '',
                                            {attributeCode, attributeValue, operator} = attributeItem;

                                        if (attributeCode) {
                                            const {
                                                options,
                                                valueType,
                                                selectType,
                                            } = controller.getAttributeType(attributeCode, attributeInfo);

                                            result = controller.getSimpleConditionStr({
                                                options,
                                                operator,
                                                valueType,
                                                selectType,
                                                attributeCode,
                                                attributeValue,
                                            });
                                            conditionArray.push(result);
                                        }
                                    });

                                    const source = conditionArray.reduce((acc, cur, index) => {
                                            return (index > 0) ? (acc + ' && ' + cur) : (cur);
                                        }, ''),
                                        ast = controller.getAstData(source);

                                    complex.diySetValue({
                                        expression: {
                                            source: source,
                                            ast: ast,
                                            clazz: "com.qpp.cgp.domain.pricing.newconfig.condition.expression.JsExpression"
                                        },
                                        clazz: "com.qpp.cgp.domain.pricing.newconfig.condition.ComplexConditionStrategy"
                                    })
                                }
                            }

                            me.isSimple = isSimple;
                            icon_switch_type.isSimple = !isSimple;
                        },
                        diyGetValue: function () {
                            const me = this,
                                simple = me.getComponent('simple'),
                                complex = me.getComponent('complex');
                            return !simple.hidden ? simple.diyGetValue() : complex.diyGetValue();
                        },
                        diySetValue: function (data) {
                            const me = this,
                                simple = me.getComponent('simple'),
                                complex = me.getComponent('complex'),
                                // 控制进入时 默认使用什么条件组件
                                isSimple = data ? data?.clazz === 'com.qpp.cgp.domain.pricing.newconfig.condition.AndOperatorConditionStrategy' : true;

                            isSimple ? simple.diySetValue(data) : complex.diySetValue(data);
                            me.setButtonText(isSimple, me);
                            me.hiddenSimplexCondition(partIsSimple);
                        },
                        hiddenSimplexCondition: function (partIsSimple) {
                            const me = this,
                                extraButtons = me.legend,
                                icon_switch_type = extraButtons.getComponent('icon_switch_type');

                            if (!partIsSimple) {
                                me.setButtonText(partIsSimple, me);
                                icon_switch_type.setVisible(false);
                            }
                        },
                        title: i18n.getKey('属性匹配条件<简单>'),
                        extraButtons: {
                            enableBtn: {
                                xtype: 'button',
                                margin: '0 0 0 5',
                                iconCls: 'icon_grid',
                                text: '添加属性条件',
                                itemId: 'icon_grid',
                                handler: function (btn) {
                                    const uxfieldset = btn.ownerCt.ownerCt,
                                        simple = uxfieldset.getComponent('simple'),
                                        simpleItems = simple.items.items,
                                        skuAttribute2 = controller.getSkuAttribute(productId);

                                    // 获取到已添加的属性条件
                                    var simpleGather = simpleItems.map(item => {
                                            return item.tagId;
                                        }),
                                        newGather = [];

                                    skuAttribute2.forEach(skuItem => {
                                        const {id, attribute, code} = skuItem;
                                        if (!simpleGather.includes(id)) {
                                            // 根据价格策略判断是否存在修改属性类型
                                            if (!Ext.isEmpty(attributePreProcessConfigs)) {
                                                attributePreProcessConfigs.forEach(attributeItem => {
                                                    const {attributeCode, valueType} = attributeItem;
                                                    (code === attributeCode) && (skuItem.attribute.valueType = valueType);
                                                })
                                            }

                                            newGather.push(skuItem);
                                        }
                                    })

                                    var store = Ext.create('Ext.data.Store', {
                                        fields: [
                                            {
                                                name: 'id',
                                                type: 'int',
                                                useNull: true
                                            },
                                            'code', 'name', 'inputType',
                                            {
                                                name: 'options',
                                                type: 'array',
                                                convert: function (value, record) {
                                                    if (Ext.isEmpty(record.get('attribute').options)) {
                                                        return [];
                                                    } else {
                                                        return record.get('attribute').options;
                                                    }
                                                }
                                            },
                                            {
                                                name: 'displayName',
                                                type: 'string'
                                            },
                                            {
                                                name: 'description',
                                                type: 'string'
                                            },
                                            {
                                                name: 'attribute',
                                                type: 'object'
                                            },
                                            {
                                                name: 'attributeCode',
                                                type: 'string',
                                                convert: function (value, record) {
                                                    return record.get('code');
                                                }
                                            },
                                            {
                                                name: 'attributeId',
                                                type: 'int',
                                                convert: function (value, record) {
                                                    var attributeId = record.get('attribute').id;
                                                    return attributeId;
                                                }
                                            },
                                            {
                                                name: 'valueType',
                                                type: 'string',
                                                convert: function (value, record) {
                                                    return record.get('attribute').valueType;
                                                }
                                            },
                                            {
                                                name: 'selectType',
                                                type: 'string',
                                                convert: function (value, record) {
                                                    return record.get('attribute').selectType;
                                                }
                                            },
                                            {//显示的是Sku属性的信息
                                                name: 'attributeName',
                                                type: 'string',
                                                convert: function (value, record) {
                                                    var result = record.get('displayName') + '<' + record.get('id') + '>';
                                                    return result;
                                                }
                                            },
                                            {//显示的是属性的信息
                                                name: 'attributeNameV2',
                                                type: 'string',
                                                convert: function (value, record) {
                                                    var attributeCode = record.get('attribute').code;
                                                    var name = record.get('attribute').name;
                                                    var result = name + '<' + attributeCode + '>';
                                                    return result;
                                                }
                                            },
                                            {
                                                name: 'isSku',
                                                type: 'boolean'
                                            },
                                            {
                                                name: 'detail',
                                                type: 'string'
                                            },
                                            {
                                                name: 'placeholder',
                                                type: 'string'
                                            },
                                            {
                                                //标识是否为必填
                                                name: 'required',
                                                type: 'boolean'
                                            }
                                        ],
                                        pageSize: 25,
                                        proxy: {
                                            type: 'pagingmemory'
                                        },
                                        data: newGather
                                    })
                                    var storeData = Ext.clone(store.proxy.data)
                                    Ext.create('Ext.window.Window', {
                                        modal: true,
                                        constrain: true,
                                        title: i18n.getKey('添加_属性条件'),
                                        layout: 'fit',
                                        width: 1000,
                                        height: 500,
                                        autoScroll: true,
                                        items: [
                                            {
                                                xtype: 'searchcontainer',
                                                itemId: 'grid',
                                                width: '60%',
                                                height: 600,
                                                gridCfg: {
                                                    store: store,
                                                    autoScroll: true,
                                                    editAction: false,
                                                    deleteAction: false,
                                                    selType: 'checkboxmodel',
                                                    customPaging: [
                                                        {value: 25},
                                                        {value: 50},
                                                        {value: 75},
                                                        {value: 100},
                                                    ],
                                                    viewConfig: {},
                                                    diySetConfig: Ext.emptyFn,//自定义对已有配置的修改
                                                    defaults: {
                                                        tdCls: 'vertical-middle',
                                                        sortable: false,
                                                        menuDisabled: true
                                                    },
                                                    columns: [
                                                        {
                                                            text: i18n.getKey('attribute') + i18n.getKey('id'),
                                                            dataIndex: 'attributeId',
                                                            itemId: 'attributeId',
                                                        },
                                                        {
                                                            text: i18n.getKey('code'),
                                                            dataIndex: 'attributeCode',
                                                            itemId: 'attributeCode',
                                                            width: 250,
                                                        },
                                                        {
                                                            text: i18n.getKey('name'),
                                                            dataIndex: 'displayName',
                                                            itemId: 'displayName',
                                                            width: 250,
                                                        },
                                                        {
                                                            text: i18n.getKey('输入值类型'),
                                                            dataIndex: 'valueType',
                                                            itemId: 'valueType',
                                                            width: 200,
                                                        },
                                                        {
                                                            text: i18n.getKey('选项类型'),
                                                            dataIndex: 'selectType',
                                                            itemId: 'selectType',
                                                            flex: 1,
                                                            renderer: function (value) {
                                                                var map = {
                                                                    NON: '输入型',
                                                                    SINGLE: '单选型',
                                                                    MULTI: '多选型'
                                                                }
                                                                return map[value];
                                                            }
                                                        },
                                                    ]
                                                },
                                                filterCfg: {
                                                    header: false,
                                                    minHeight: 45,
                                                    bodyStyle: 'border: 1px solid #c0c0c0;',
                                                    border: '1 1 0 1',
                                                    layout: {
                                                        type: 'column',
                                                        columns: 4
                                                    },
                                                    defaults: {
                                                        isLike: false,
                                                        margin: '10 10 5 10'
                                                    },
                                                    searchActionHandler: function (btn) { //重写本地查询
                                                        var me = this,
                                                            form = me.ownerCt.ownerCt,
                                                            searchcontainer = form.ownerCt,
                                                            store = searchcontainer.grid.store,
                                                            filterData = form.getQuery()

                                                        if (filterData.length) {
                                                            store.proxy.data = controller.getFilteredValues(filterData, storeData);
                                                        } else {
                                                            store.proxy.data = storeData;
                                                        }
                                                        store.load();
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'attributeId',
                                                            itemId: 'attributeId',
                                                            hideTrigger: true,
                                                            enforceMaxLength: true,
                                                            fieldLabel: i18n.getKey('attribute') + i18n.getKey('id'),
                                                        },
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'attribute.code',
                                                            itemId: 'attribute.code',
                                                            enforceMaxLength: true,
                                                            fieldLabel: i18n.getKey('code'),
                                                        },
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'displayName',
                                                            itemId: 'displayName',
                                                            enforceMaxLength: true,
                                                            fieldLabel: i18n.getKey('name'),
                                                        },
                                                    ]
                                                }
                                            }
                                        ],
                                        bbar: {
                                            xtype: 'bottomtoolbar',
                                            saveBtnCfg: {
                                                handler: function (btn) {
                                                    const win = btn.ownerCt.ownerCt,
                                                        grid = win.getComponent('grid');

                                                    const getSelection = grid.grid.getSelectionModel().getSelection();

                                                    getSelection.forEach(item => {
                                                        simple.add(createConditionComp(item.data))
                                                    })
                                                    win.close();
                                                }
                                            }
                                        }
                                    }).show();
                                }
                            },
                            enableBtn1: {
                                xtype: 'button',
                                margin: '0 0 0 5',
                                isSimple: true,
                                hidden: isDisabledChangeCondition,
                                disabled: isDisabledChangeCondition,
                                itemId: 'icon_switch_type',
                                iconCls: 'icon_switch_type',
                                componentCls: "btnOnlyIcon",
                                tooltip: '切换_属性匹配条件<复杂>',
                                handler: function (btn) {
                                    const fieldSet = btn.ownerCt.ownerCt;

                                    fieldSet.setButtonText(btn.isSimple, fieldSet);
                                }
                            },
                        },
                        items: [
                            {
                                xtype: 'fieldcontainer',
                                itemId: 'simple',
                                name: 'simple',
                                width: '100%',
                                layout: 'vbox',
                                defaults: {
                                    margin: '5 25 5 50',
                                    labelWidth: 60,
                                },
                                getName: function () {
                                    return this.name
                                },
                                diySetValue: function (data) {
                                    const me = this,
                                        singleAttributePredicates = data?.singleAttributePredicates || [];

                                    // 通过id获取属性值
                                    singleAttributePredicates.forEach(item => {
                                        // 通过价格表的attributeId找到该属性数据
                                        skuAttribute.forEach(skuAttributeItem => {
                                            const code = skuAttributeItem.code;
                                            if (item.attributeCode === code) {
                                                me.add(createConditionComp(skuAttributeItem));
                                                const comp = me.getComponent(code);
                                                comp && comp.diySetValue(item);
                                            }
                                        })
                                    });
                                },
                                diyGetValue: function () {
                                    const me = this,
                                        itmes = me.items.items;
                                    var result = [];
                                    itmes.forEach(item => {
                                        const value = item.diyGetValue();
                                        (!item.hidden && value) && (result.push(value))
                                    });
                                    return {
                                        clazz: "com.qpp.cgp.domain.pricing.newconfig.condition.AndOperatorConditionStrategy",
                                        singleAttributePredicates: result
                                    };
                                },
                                items: simpleArray
                            },
                            {
                                xtype: 'container',
                                itemId: 'complex',
                                name: 'complex',
                                width: 780,
                                height: 300,
                                hidden: true,
                                getName: function () {
                                    return this.name
                                },
                                diySetValue: function (data) {
                                    const me = this,
                                        complexCondition = me.getComponent('complexCondition');

                                    complexCondition.setValue(data);
                                },
                                diyGetValue: function () {
                                    const me = this,
                                        complexCondition = me.getComponent('complexCondition'),
                                        value = complexCondition.getValue();
                                    if (value['source']) {
                                        return {
                                            expression: {
                                                source: value['source'],
                                                ast: value['ast'],
                                                clazz: "com.qpp.cgp.domain.pricing.newconfig.condition.expression.JsExpression"
                                            },
                                            clazz: "com.qpp.cgp.domain.pricing.newconfig.condition.ComplexConditionStrategy"
                                        };
                                    } else {
                                        return null;
                                    }
                                },
                                items: [
                                    {
                                        xtype: 'customconditionpanelv2',
                                        itemId: 'complexCondition',
                                        name: 'complexCondition',
                                        isAllowBlank: null,
                                        height: 290,
                                        width: 770,
                                        priceConfigData: priceConfigData,
                                        contentAttributeStore: filterContentAttributeStore,
                                    },
                                ],
                            }
                        ],
                    },
                    {
                        xtype: 'grid',
                        allowBlank: true,
                        autoScroll: true,
                        name: 'qtyPricingTableItems',
                        itemId: 'qtyPricingTableItems',
                        width: 800,
                        maxHeight: 600,
                        getName: function () {
                            return this.name
                        },
                        diySetValue: function (data) {
                            const me = this;
                            !me.store.proxy.data && (me.store.proxy.data = [])
                            me.store.proxy.data = data;

                            setTimeout(() => {
                                me.store.load();
                            }, 1000)
                        },
                        diyGetValue: function () {
                            const me = this;
                            !me.store.proxy.data && (me.store.proxy.data = [])
                            var data = me.store.proxy.data;
                            var newData = [];

                            // 删除为空字段
                            data.forEach(item => {
                                for (var key in item) {
                                    (!item[key]) && (item[key] !== 0) && delete item[key];
                                }
                                newData.push(item);
                            })
                            return newData;
                        },
                        tbar: [
                            {
                                xtype: 'button',
                                componentCls: "btnOnlyIcon",
                                text: JSCreateFont('green', true, '价格表')
                            },
                            '->',
                            {
                                xtype: 'button',
                                itemId: 'excel',
                                text: 'Excel导入',
                                iconCls: 'icon_export',
                                handler: function (btn) {
                                    const grid = btn.ownerCt.ownerCt;
                                    Ext.create('Ext.window.Window', {
                                        width: 500,
                                        modal: true,
                                        constrain: true,
                                        title: i18n.getKey('Excel导入'),
                                        layout: 'fit',
                                        items: [
                                            {
                                                xtype: 'form',
                                                border: false,
                                                itemId: 'form',
                                                width: '100%',
                                                layout: 'hbox',
                                                defaults: {
                                                    margin: 10
                                                },
                                                items: [
                                                    {
                                                        xtype: 'uxfilefield',
                                                        itemId: 'file',
                                                        name: 'file',
                                                        allowBlank: false,
                                                        autoScroll: true,
                                                        enableKeyEvents: true,
                                                        buttonText: i18n.getKey('choice'),
                                                        fieldLabel: i18n.getKey('Execl文件'),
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
                                                        margin: '12 0 10 55',
                                                        handler: function (btn) {
                                                            // 创建一个隐藏的<a>元素
                                                            var link = document.createElement('a');
                                                            link.style.display = 'none';
                                                            document.body.appendChild(link);

                                                            // 设置<a>元素的属性
                                                            link.href = path + 'js/productpartprice/file/template.xls';
                                                            link.download = 'template.xls';

                                                            // 模拟点击<a>元素进行下载
                                                            link.click();

                                                            // 移除<a>元素
                                                            document.body.removeChild(link);
                                                        }
                                                    }
                                                ]
                                            },
                                        ],
                                        bbar: {
                                            xtype: 'bottomtoolbar',
                                            saveBtnCfg: {
                                                handler: function (btn) {
                                                    const win = btn.ownerCt.ownerCt,
                                                        form = win.getComponent('form'),
                                                        url = adminPath + 'api/partItemPricingTableSettings/importExcel';

                                                    form.getForm().submit({
                                                        url: url,
                                                        method: 'POST',
                                                        success: function (form, action) {
                                                            const data = action.response.data;
                                                            !grid.store.proxy.data && (grid.store.proxy.data = [])
                                                            data.forEach(item => {
                                                                if(item?.from){
                                                                    grid.store.proxy.data.push(item);
                                                                }
                                                            })
                                                            grid.store.load();
                                                            win.close();
                                                            Ext.Msg.alert('提示', '导入成功!')
                                                        },
                                                        failure: function (form, action) {
                                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey(action?.response?.data?.errorParams?.errorMsg || '导入失败!'));
                                                        }
                                                    });
                                                }
                                            }
                                        }
                                    }).show();
                                }
                            },
                            {
                                xtype: 'button',
                                itemId: 'addPrice',
                                text: '添加区间价格项',
                                iconCls: 'icon_add',
                                handler: function (btn) {
                                    const grid = btn.ownerCt.ownerCt;
                                    controller.createEditWindow(false, grid)
                                }
                            },
                            {
                                xtype: 'button',
                                itemId: 'clear',
                                text: '清空',
                                iconCls: 'icon_clear',
                                handler: function (btn) {
                                    const grid = btn.ownerCt.ownerCt;
                                    Ext.Msg.confirm('提示', '是否清空价格表', function (selector) {
                                        if (selector === 'yes') {
                                            grid.store.proxy.data = [];
                                            grid.store.load();
                                        }
                                    })
                                }
                            }
                        ],
                        store: {
                            fields: [
                                {
                                    name: 'from',
                                    type: 'number',
                                    convert: function (value, record) {
                                        return !value ? null : value;
                                    }
                                },
                                {
                                    name: 'to',
                                    type: 'number',
                                    convert: function (value, record) {
                                        return !value ? null : value;
                                    }
                                },
                                {
                                    name: 'price',
                                    type: 'number',
                                },
                                'description'],
                            sorters: [{
                                property: 'from',
                                direction: 'ASC'
                            }],
                            data: []
                        },
                        columns: [
                            {
                                xtype: 'rownumberer',
                                tdCls: 'vertical-middle',
                                width: 45
                            },
                            {
                                xtype: 'actioncolumn',
                                itemId: 'actioncolumn',
                                width: 60,
                                sortable: false,
                                tdCls: 'vertical-middle',
                                resizable: false,
                                menuDisabled: true,
                                items: [
                                    {
                                        itemId: 'actionedit',
                                        iconCls: 'icon_edit icon_margin',  // Use a URL in the icon config
                                        tooltip: 'Edit',
                                        handler: function (view, rowIndex, colIndex, icon, event, record) {
                                            var grid = view.ownerCt;
                                            controller.createEditWindow(true, grid, record, rowIndex);
                                        }
                                    },
                                    {
                                        iconCls: 'icon_remove icon_margin',
                                        itemId: 'actionremove',
                                        tooltip: 'Remove',
                                        handler: function (view, rowIndex, colIndex) {
                                            var store = view.getStore();
                                            store.removeAt(rowIndex);
                                            if (store.proxy.data) {//处理本地数据
                                                store.proxy.data.splice(rowIndex, 1);
                                            }
                                        }
                                    }
                                ]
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
                                renderer: function (value, metadata, record) {
                                    metadata.tdAttr = 'data-qtip ="' + value + '"';
                                    return JSAutoWordWrapStr(value);
                                }
                            },
                        ]
                    }
                ]
            },
        ];
        me.callParent();
        me.listeners = {
            afterrender: function (comp) {
                comp.diySetValue(comp.data)
            }
        }
    },
    diySetValue: function (data) {
        const me = this,
            form = me.getComponent('form');

        form.setValue(data);
    },
    diyGetValue: function () {
        const me = this,
            form = me.getComponent('form'),
            items = form.items.items;

        var result = {};
        items.forEach(item => {
            result[item.name] = (item.diyGetValue) ? (item.diyGetValue()) : (item.getValue());
        })

        return result;
    }
})