/**
 * @author xiu
 * @date 2024/7/29
 */
Ext.Loader.syncRequire([
    'CGP.manufactureproductionconfig.model.ProductAttributeMode',
    'CGP.common.conditionv2.view.KeyToConditionGrid',
])

Ext.define('CGP.manufactureproductionconfig.view.CreateGridManufactureProductionConfig', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.grid_manufacture_production_config',
    layout: 'fit',
    initComponent: function () {
        var me = this,
            isEnableMu = false,
            id = JSGetQueryString('id'),
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            isSku = JSGetQueryString('isSku') === 'true',
            controller = Ext.create('CGP.manufactureproductionconfig.controller.Controller'),
            defaults = Ext.create('CGP.manufactureproductionconfig.defaults.ManufactureproductionconfigDefaults'),
            {data} = defaults,
            productLocationsData = controller.getProductLocationsDataV2(id),
            productLocationStore = Ext.create('CGP.manufactureproductionconfig.store.ManufactureproductionconfigStore', {
                autoLoad: false,
            }),
            countriesStore = Ext.create('CGP.shippingquotationtemplatemanage.store.CountriesStore', {
                autoLoad: false,
            }),
            contextData = JSBuildProductContentData(productId, 'args.context'),
            contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contentAttributeStore',
                data: contextData
            }),
            productMatcherStore = {
                fields: [
                    {
                        name: 'id',
                        type: 'string',
                    },
                    {
                        name: 'clazz',
                        type: 'string'
                    },
                    {
                        name: 'isInclude',
                        type: 'boolean'
                    },
                    {
                        name: 'skuAttributeCode',
                        type: 'string'
                    },

                    // 离散型
                    {
                        name: 'optionValues',
                        type: 'array'
                    },

                    // 连续型
                    {
                        name: 'range',
                        type: 'object'
                    },
                ],
                groupField: 'clazz',
                data: []
            };

        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('保存'),
                iconCls: 'icon_save',
                handler: function (btn) {
                    var queryData = me.getValue(),
                        productLocationsDataId = productLocationsData?._id;

                    controller.editProductLocations(productLocationsDataId, queryData, function (data) {
                        var dataId = data._id;
                        setTimeout(item => {
                            !productLocationsDataId && JSOpen({
                                id: 'gridmanufactureproductionconfig',
                                url: path + 'partials/manufactureproductionconfig/gridmanufactureproductionconfig.html' +
                                    '?id=' + dataId +
                                    '&productId=' + productId +
                                    '&isSku=' + isSku +
                                    '&attributeVersionId=' + attributeVersionId,
                                title: i18n.getKey('产品生产基地配置') + '(产品:' + productId + ')',
                                refresh: true
                            })
                        }, 2000)
                    })
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('清除缓存'),
                iconCls: 'icon_clear',
                tooltip: '由于在计算生产基地时会获取上一个缓存中的生产基地计算,当修改产品下生产基地配置后应当清除一遍缓存以做更新!',
                handler: function (btn) {
                    Ext.Msg.confirm(i18n.getKey('提示'), i18n.getKey('是否清除产品生产基地缓存!'), function (selector) {
                        if (selector === 'yes') {
                            controller.clearGlobalCacheQuery(productId);
                        }
                    })
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('删除配置'),
                iconCls: 'icon_remove',
                hidden: !productLocationsData,
                handler: function (btn) {
                    var {_id} = productLocationsData,
                        url = adminPath + `api/product/product-locations/${_id}`

                    Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否删除产品基地配置?'), function (selector) {
                        if (selector === 'yes') {
                            controller.deleteQuery(url, function () {
                                setTimeout(item => {
                                    JSOpen({
                                        id: 'gridmanufactureproductionconfig',
                                        url: path + 'partials/manufactureproductionconfig/gridmanufactureproductionconfig.html' +
                                            '?productId=' + productId +
                                            '&isSku=' + isSku +
                                            '&attributeVersionId=' + attributeVersionId,
                                        title: i18n.getKey('产品生产基地配置') + '(产品:' + productId + ')',
                                        refresh: true
                                    })
                                }, 2000)
                            });
                        }
                    })
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('refresh'),
                iconCls: 'icon_refresh',
                handler: function (btn) {
                    location.reload();
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('grid'),
                iconCls: 'icon_grid',
                hidden: true,
                handler: function (btn) {

                    JSOpen({
                        id: 'gridmanufactureproductionconfigmain',
                        url: path + 'partials/manufactureproductionconfig/gridmanufactureproductionconfigmain.html' +
                            `?id=${id}` +
                            `&productId=${productId}` +
                            `&isSku=${isSku}` +
                            `&attributeVersionId=${attributeVersionId}`,
                        title: i18n.getKey('gridmanufactureproductionconfigmain'),
                        refresh: true
                    })
                }
            }
        ]

        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '10 25 5 25',
                    width: 350,
                    labelWidth: 130,
                    allowBlank: false,
                },
                items: [
                    {
                        xtype: 'numberfield',
                        name: 'sequence',
                        itemId: 'sequence',
                        fieldLabel: i18n.getKey('执行序号'),
                        allowBlank: false,
                        hidden: true,
                        value: 0
                    },
                    {
                        xtype: 'gridcombo',
                        name: 'location',
                        itemId: 'location',
                        fieldLabel: i18n.getKey('生产基地'),
                        allowBlank: false,
                        haveReset: true,
                        isHiddenCheckSelected: true,
                        displayField: 'name',
                        valueField: '_id',
                        store: productLocationStore,
                        diySetValue: function (data) {
                            var me = this;
                            if (data) {
                                var {_id} = data;
                                me.setInitialKeyValues('_id', [_id]);
                            }
                        },
                        editable: false,
                        multiSelect: false,
                        matchFieldWidth: false,
                        defaultListConfig: {
                            multiSelect: false,
                        },
                        gridCfg: {
                            store: productLocationStore,
                            height: 400,
                            width: 800,
                            columns: [
                                {
                                    text: i18n.getKey('id'),
                                    width: 120,
                                    dataIndex: '_id',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('name'),
                                    width: 150,
                                    dataIndex: 'name',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('code'),
                                    width: 150,
                                    dataIndex: 'code',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('country'),
                                    width: 100,
                                    dataIndex: 'countryCode',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('state'),
                                    width: 150,
                                    dataIndex: 'state',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('city'),
                                    flex: 1,
                                    dataIndex: 'city',
                                    sortable: true
                                },
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: productLocationStore,
                                displayInfo: true,
                            })
                        },
                        filterCfg: {
                            layout: {
                                type: 'column',
                                columns: 3
                            },
                            defaults: {
                                margin: 5,
                                isLike: false,
                            },
                            items: [
                                {
                                    xtype: 'numberfield',
                                    name: '_id',
                                    itemId: '_id',
                                    hideTrigger: true,
                                    isLike: false,
                                    fieldLabel: i18n.getKey('id'),
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'name',
                                    itemId: 'name',
                                    isLike: false,
                                    fieldLabel: i18n.getKey('name'),
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'code',
                                    itemId: 'code',
                                    isLike: false,
                                    fieldLabel: i18n.getKey('code'),
                                },
                            ]
                        },
                    },
                    {
                        xtype: 'gridcombo',
                        name: 'addressMatch',
                        itemId: 'addressMatch',
                        fieldLabel: i18n.getKey('收件人匹配地址'),
                        isLike: false,
                        haveReset: true,
                        isHiddenCheckSelected: true,
                        displayField: 'isoCode2',
                        valueField: 'isoCode2',
                        store: countriesStore,
                        diySetValue: function (data) {
                            var me = this;
                            if (data) {
                                var {countryCode} = data;
                                me.setInitialKeyValues('isoCode2', [countryCode]);
                            }
                        },
                        editable: false,
                        multiSelect: false,
                        matchFieldWidth: false,
                        defaultListConfig: {
                            multiSelect: false,
                        },
                        gridCfg: {
                            store: countriesStore,
                            height: 400,
                            width: 800,
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    autoSizeColumn: false,
                                    itemId: 'rownumberer',
                                    width: 45,
                                    resizable: true,
                                    menuDisabled: true,
                                    tdCls: 'vertical-middle'
                                },
                                {
                                    text: i18n.getKey('id'),
                                    width: 120,
                                    dataIndex: 'id',
                                },
                                {
                                    text: i18n.getKey('name'),
                                    dataIndex: 'name',
                                    width: 250,
                                },
                                {
                                    text: i18n.getKey('code'),
                                    dataIndex: 'isoCode2',
                                    flex: 1
                                },
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: countriesStore,
                                displayInfo: true,
                            })
                        },
                        filterCfg: {
                            layout: {
                                type: 'column',
                                columns: 3
                            },
                            defaults: {
                                margin: 5,
                                isLike: false,
                            },
                            items: [
                                {
                                    xtype: 'numberfield',
                                    fieldLabel: i18n.getKey('id'),
                                    name: 'id',
                                    itemId: 'id',
                                    hideTrigger: true,
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('name'),
                                    name: 'name',
                                    itemId: 'name'
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('code'),
                                    name: 'isoCode2',
                                    itemId: 'isoCode2'
                                },
                            ]
                        },
                    },
                    {
                        xtype: 'rangevaluefield',
                        name: 'qtyRangeMatcher',
                        itemId: 'qtyRangeMatcher',
                        allowBlank: false,
                        labelAlign: 'left',
                        width: 500,
                        originSetValue: function (data) {
                            var me = this;
                            var simpleInput = me.getComponent('simpleInput');
                            var complexInput = me.getComponent('complexInput');
                            var operator = me.getComponent('operator');
                            var operation = '';
                            if (data) {
                                if (!Ext.isEmpty(data.minValue) && !Ext.isEmpty(data.maxValue)) {//最大最小都有
                                    complexInput.getComponent('minValue').setValue(data.minValue);
                                    complexInput.getComponent('maxValue').setValue(data.maxValue);
                                    if (data.isEqualToMin == true && data.isEqualToMax == true) {
                                        operation = '[min,max]';
                                    } else if (data.isEqualToMin == false && data.isEqualToMax == true) {
                                        operation = '(min,max]';
                                    } else if (data.isEqualToMin == false && data.isEqualToMax == false) {
                                        operation = '(min,max)';
                                    } else if (data.isEqualToMin == true && data.isEqualToMax == false) {
                                        operation = '[min,max)';
                                    }
                                } else {
                                    simpleInput.setValue(Ext.isEmpty(data.minValue) ? data.maxValue : data.minValue);
                                    if (!Ext.isEmpty(data.minValue) && data.isEqualToMin == true) {
                                        operation = '>=';
                                    } else if (!Ext.isEmpty(data.minValue) && data.isEqualToMin == false) {
                                        operation = '>';
                                    } else if (!Ext.isEmpty(data.maxValue) && data.isEqualToMax == true) {
                                        operation = '<=';
                                    } else if (!Ext.isEmpty(data.maxValue) && data.isEqualToMax == false) {
                                        operation = '<';
                                    }
                                }
                                operator.setValue(operation);
                            } else {
                                operator.setValue('<');
                                simpleInput.setValue(null);
                            }
                        },
                        diySetValue: function (data) {
                            if (data) {
                                var me = this,
                                    {isLeftClose, isRightClose, min, max} = data,
                                    result = {
                                        minValue: min || '',
                                        maxValue: max || '',
                                        isEqualToMin: isLeftClose || '',
                                        isEqualToMax: isRightClose || '',
                                    }

                                me.originSetValue(result);
                            }
                        },
                        fieldLabel: i18n.getKey('购买数量区间匹配'),
                    },
                    {
                        xtype: 'radiogroup',
                        fieldLabel: i18n.getKey('产品属性匹配策略'),
                        name: 'matchingStrategy',
                        itemId: 'matchingStrategy',
                        margin: '0 25 0 25',
                        defaults: {
                            flex: 1,
                        },
                        layout: {
                            type: 'hbox',
                            align: 'left'
                        },
                        setIsSkuItemConfig: function () {
                            var me = this,
                                form = me.ownerCt,
                                compGather = ['matchingStrategy', 'attributeValueMatchers', 'spelExpression'];

                            compGather.forEach(item => {
                                var comp = form.getComponent(item);
                                comp.setVisible(!isSku);
                                comp.setDisabled(isSku);
                            })
                        },
                        diySetValue: function (data) {
                            var me = this;

                            if (data) {
                                me.setValue({
                                    matchingStrategy: data
                                });
                            }
                        },
                        items: [
                            {
                                boxLabel: '产品属性',
                                name: 'matchingStrategy',
                                inputValue: 'productAttribute',
                                checked: true
                            },
                            {
                                boxLabel: '表达式',
                                name: 'matchingStrategy',
                                inputValue: 'spelExpression',
                            },
                        ],
                        listeners: {
                            afterrender: function (comp) {
                                isSku && comp.setIsSkuItemConfig();
                            },
                            change: function (combo, value) {
                                var {matchingStrategy} = value,
                                    form = combo.ownerCt,
                                    isProductAttribute = matchingStrategy === 'productAttribute',
                                    compGather = [
                                        {
                                            compName: 'attributeValueMatchers',
                                            visible: isProductAttribute,
                                            disabled: !isProductAttribute
                                        },
                                        {
                                            compName: 'spelExpression',
                                            visible: !isProductAttribute,
                                            disabled: isProductAttribute
                                        },
                                    ];

                                compGather.forEach((item) => {
                                    var {compName, visible, disabled} = item,
                                        comp = form.getComponent(compName);

                                    comp.setVisible(visible);
                                    comp.setDisabled(disabled);
                                })
                            }
                        }
                    },
                    {
                        xtype: 'gridfieldwithcrudv2',
                        name: 'attributeValueMatchers',
                        itemId: 'attributeValueMatchers',
                        fieldLabel: i18n.getKey('产品属性匹配项'),
                        width: 1200,
                        allowBlank: false,
                        diySetValue: function (data) {
                            if (data) {
                                var me = this,
                                    store = me._grid.store,
                                    {attributeValueMatchers} = data;

                                attributeValueMatchers.forEach(item => {
                                    item['id'] = JSGetUUID();
                                })

                                store.proxy.data = attributeValueMatchers;
                                store.load();
                            }
                        },
                        gridConfig: {
                            autoScroll: true,
                            maxHeight: 550,
                            features: [
                                {
                                    ftype: 'grouping',
                                    groupByText: '用本字段分组',
                                    showGroupsText: '显示分组',
                                    groupHeaderTpl: [
                                        '<span style="color:red;">{name:this.belongsToParent}</span>',
                                        ' ',
                                        {
                                            belongsToParent: function (name) {
                                                if (name === 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher') {
                                                    return '连续型'
                                                } else {
                                                    return '离散型'
                                                }
                                            }
                                        }
                                    ],
                                    startCollapsed: true,
                                }
                            ],
                            addHandler: function (btn) {
                                var grid = btn.ownerCt.ownerCt,
                                    store = grid.getStore();

                                controller.createProductMatcherWindow(null, store, contentAttributeStore, function (data) {
                                    store.proxy.data.push(data);
                                    store.load();
                                })
                            },
                            editHandler: function (view, rowIndex, colIndex, icon, event, record) {
                                var grid = view.ownerCt,
                                    store = grid.store;

                                controller.createProductMatcherWindow(record.data, store, contentAttributeStore, function (data) {
                                    var dataId = data?.id,
                                        storeData = store.proxy.data;

                                    storeData.forEach((item, index) => {
                                        var {id} = item;
                                        if (id === dataId) {
                                            storeData.splice(index, 1, data);
                                        }
                                    })
                                    store.load();
                                })
                            },
                            deleteHandler: function (view, rowIndex, colIndex, icon, event, record) {
                                var grid = view.ownerCt,
                                    store = grid.store,
                                    storeData = store.proxy.data,
                                    recordId = record.get('id');

                                storeData.forEach((item, index) => {
                                    var {id} = item;
                                    if (id === recordId) {
                                        storeData.splice(index, 1);
                                    }
                                })
                                store.load();
                            },
                            store: productMatcherStore,
                            columns: [
                                {
                                    dataIndex: 'range',
                                    text: i18n.getKey('name'),
                                    width: 150,
                                    renderer: function (value, metaData, record) {
                                        var range = record.get('range'),
                                            newValue = '';

                                        if (range) {
                                            newValue = range['name'];
                                        }

                                        metaData.tdAttr = `data-qtip="${newValue}"`;
                                        return newValue;
                                    }
                                },
                                {
                                    dataIndex: 'clazz',
                                    text: i18n.getKey('type'),
                                    width: 170,
                                    renderer: function (value, metaData, record) {
                                        var clazzTypeGather = {
                                            'com.qpp.cgp.domain.manufacture.DiscreteAvMatcher': function () {
                                                return '离散型'
                                            },
                                            'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher': function () {
                                                var prefix = '连续型',
                                                    range = record.get('range'),
                                                    rangeClazz = controller.getRangeClazz(range),
                                                    clazzSuffix = controller.getLastPart(rangeClazz),
                                                    clazzGather = {
                                                        // 固定值
                                                        FixedConstraintRangeDTO: ' (固定值)',
                                                        // 动态值
                                                        DynamicConstraintRangeDTO: ' (动态值)',
                                                        // 自定义表达式
                                                        CustomConstraintRangeDTO: ' (表达式)',
                                                        // 组合范围
                                                        CompositeContinusRangeDTO: ' (组合范围)',
                                                    },
                                                    suffix = clazzGather[clazzSuffix];

                                                return prefix + suffix;
                                            }
                                        };

                                        return clazzTypeGather[value]();
                                    }
                                },
                                {
                                    dataIndex: 'skuAttributeCode',
                                    text: i18n.getKey('属性代码'),
                                    width: 200,
                                    renderer: function (value, metaData, record) {
                                        metaData.tdAttr = 'data-qtip="' + value + '"';
                                        return value;
                                    }
                                },
                                {
                                    dataIndex: 'isInclude',
                                    text: i18n.getKey('是否取反'),
                                    renderer: function (value, metaData, record) {
                                        const valueGather = {
                                                true: {
                                                    text: '是',
                                                    color: 'green'
                                                },
                                                false: {
                                                    text: '否',
                                                    color: 'red'
                                                },
                                            },
                                            showText = valueGather[!!value],
                                            {text, color} = showText;

                                        return JSCreateFont(color, true, text);
                                    }
                                },
                                {
                                    dataIndex: 'clazz',
                                    flex: 1,
                                    text: i18n.getKey('值(code)'),
                                    renderer: function (value, metaData, record) {
                                        var skuAttributeCode = record.get('skuAttributeCode'),
                                            clazzTypeGather = {
                                                'com.qpp.cgp.domain.manufacture.DiscreteAvMatcher': function () {
                                                    return record.get('optionValues');
                                                },
                                                'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher': function () {
                                                    var range = record.get('range'),
                                                        rangeClazz = controller.getRangeClazz(range),
                                                        clazzSuffix = controller.getLastPart(rangeClazz),
                                                        clazzGather = {
                                                            // 固定值
                                                            FixedConstraintRangeDTO: function () {
                                                                return controller.getFixedConstraintRangeValue(range, skuAttributeCode);
                                                            },
                                                            // 动态值
                                                            DynamicConstraintRangeDTO: function () {
                                                                return '';
                                                            },
                                                            // 自定义表达式
                                                            CustomConstraintRangeDTO: function () {
                                                                var {rangeExpression} = range;

                                                                return rangeExpression?.expression || rangeExpression;
                                                            },
                                                            // 组合范围
                                                            CompositeContinusRangeDTO: function () {
                                                                return '';
                                                            },
                                                        }

                                                    return clazzGather[clazzSuffix]();
                                                }
                                            },
                                            result = clazzTypeGather[value]();

                                        metaData.tdAttr = 'data-qtip="' + result + '"';

                                        return JSAutoWordWrapStr(result);
                                    }
                                }
                            ]
                        },
                        winConfig: {
                            formConfig: {}
                        }
                    },
                    {
                        xtype: 'expression_textarea',
                        name: 'spelExpression',
                        itemId: 'spelExpression',
                        allowBlank: false,
                        labelAlign: 'left',
                        hidden: true,
                        disabled: true,
                        fieldLabel: i18n.getKey('表达式'),
                        width: 1200,
                        minHeight: 400,
                        resultType: 'expression',
                        contentAttributeStore: contentAttributeStore,
                        diySetValue: function (data) {
                            var me = this,
                                expression = me.controller.splitFunctionBody(data);
                            me.setValue(expression)
                        },
                        toolbarCfg: {
                            enableOverflow: true,
                            items: [
                                {
                                    xtype: 'button',
                                    text: '编辑表达式',
                                    count: 0,
                                    itemId: 'edit',
                                    iconCls: 'icon_edit',
                                    handler: function (btn) {
                                        var description = btn.up('[xtype=expression_textarea]');
                                        var controller = Ext.create('CGP.common.condition.controller.Controller');
                                        var str = description.getValue();
                                        var expression = controller.splitFunctionBody(str);
                                        if (JSGetQueryString('groupId')) {
                                            var data = Ext.clone(window.attributeV2.groupTreeStoreData);
                                            var groupTreeStoreDataStore = Ext.create('CGP.productattributemappingv2.store.GroupTreeStore', {
                                                root: {
                                                    expanded: true,
                                                    children: data
                                                }
                                            });
                                            var win = Ext.create('CGP.common.range.view.condition.SpecialCustomConditionWin', {
                                                animateTarget: btn.el,//动画的起点
                                                initData: expression,
                                                contextType: 'normal',
                                                groupTreeStoreDataStore: groupTreeStoreDataStore,
                                                saveHandler: function (str) {
                                                    var expression = controller.splitFunctionBody(str);
                                                    description.setValue(expression);
                                                }
                                            });
                                            win.show()
                                        } else {
                                            var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
                                                animateTarget: btn.el,//动画的起点
                                                initData: expression,
                                                contextType: 'normal',//上下文的形式 是normal还是profile,diyContext
                                                contentAttributeStore: contentAttributeStore,
                                                saveHandler: function (str) {
                                                    var expression = controller.splitFunctionBody(str);
                                                    description.setValue(expression);
                                                }
                                            });
                                            win.show()
                                        }
                                    }
                                },
                                {
                                    xtype: 'button',
                                    text: '格式化',
                                    iconCls: 'icon_config',
                                    handler: function (btn) {
                                        var description = btn.up('[xtype=expression_textarea]');
                                        var str = description.getValue();
                                        var tabchar = ' ';
                                        var tabsize = '4';
                                        description.setValue(window.js_beautify(str, tabsize, tabchar));
                                    }
                                },
                            ]
                        },
                    }
                ],
                listeners: {
                    afterrender: function () {
                        productLocationsData && me.setValue(productLocationsData);
                    }
                }
            }
        ];

        me.callParent();
    },
    getValue: function () {
        var me = this,
            controller = Ext.create('CGP.manufactureproductionconfig.controller.Controller'),
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),

            isSku = JSGetQueryString('isSku') === 'true',
            form = me.getComponent('form'),
            spelExpressionComp = form.getComponent('spelExpression'),
            spelExpression2 = spelExpressionComp.diyGetValue(),
            formValue = form.getValues(),
            {
                addressMatch,
                matchingStrategy,
                maxValue,
                minValue,
                operator,
                location,
                sequence,
                attributeValueMatchers,
            } = formValue,
            {isRightClose, isLeftClose} = controller.getOperator(operator),
            isProductAttribute = matchingStrategy === 'productAttribute',
            productMatcherClazz = isProductAttribute ? 'com.qpp.cgp.domain.manufacture.AttributeBasedProductMatcher' : 'com.qpp.cgp.domain.manufacture.SpelExpressMatcher',
            isSkuGather = {
                true: {
                    productType: 'SKU',
                    productClazz: 'com.qpp.cgp.domain.product.SkuProduct',
                    productMatcher: null,
                },
                false: {
                    productType: 'CONFIGURABLE',
                    productClazz: 'com.qpp.cgp.domain.product.ConfigurableProduct',
                    productMatcher: {
                        clazz: productMatcherClazz,
                        attributeValueMatchers: isProductAttribute ? attributeValueMatchers : null,
                        spelExpression: isProductAttribute ? null : spelExpression2?.operation?.expression
                    }
                }
            },
            {productType, productClazz, productMatcher} = isSkuGather[isSku],
            result = {
                clazz: 'com.qpp.cgp.domain.manufacture.AddressBasedProductLocationConfig',
                product: {
                    clazz: productClazz,
                    type: productType,
                    id: +productId
                },
                sequence: sequence,
                location: {
                    clazz: 'com.qpp.cgp.domain.manufacture.ProductLocation',
                    _id: location[0]
                },
                addressMatch: {
                    clazz: 'com.qpp.cgp.domain.manufacture.SpecifiedCountryMatcher',
                    countryCode: addressMatch[0]
                },
                qtyRangeMatcher: {
                    clazz: 'com.qpp.cgp.domain.manufacture.QtyRangeMatcher',
                    min: minValue,
                    max: maxValue,
                    isRightClose: isRightClose,
                    isLeftClose: isLeftClose,
                },
                productMatcher: productMatcher
            }

        if (attributeVersionId) {
            result['versionedProductAttribute'] = {
                clazz: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute',
                _id: +attributeVersionId
            }
        }

        return result;
    },
    setValue: function (data) {
        if (data) {
            var me = this,
                form = me.getComponent('form'),
                {productMatcher} = data,
                isSpelExpression = productMatcher?.clazz === 'com.qpp.cgp.domain.manufacture.SpelExpressMatcher',
                matchingStrategy = isSpelExpression ? 'spelExpression' : 'attributeValueMatchers',
                matchingStrategyGather = {
                    spelExpression: function () {
                        data['matchingStrategy'] = 'spelExpression';

                        data['spelExpression'] = productMatcher['spelExpression'];
                    },
                    attributeValueMatchers: function () {
                        data['matchingStrategy'] = 'productMatcher';

                        data['attributeValueMatchers'] = productMatcher;
                    }
                },
                items = form.items.items;

            matchingStrategyGather[matchingStrategy]();
            items.forEach(item => {
                var {name, disabled} = item;
                if (!disabled) {
                    item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                }
            })
        }
    }
})