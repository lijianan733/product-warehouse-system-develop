Ext.Loader.syncRequire([
    'CGP.productpartprice.view.conditionComp',
]);
Ext.define('CGP.product.view.minimumorderquantityconfig.MinimumOrderQuantityConfig', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.minimum_order_quantity_config',
    title: i18n.getKey('最小订购数量策略'),
    layout: 'fit',
    queryId: '',
    constrain: true,
    autoScroll: true,
    initComponent: function () {
        var me = this,
            productPartPriceController = Ext.create('CGP.productpartprice.controller.Controller'),
            productId = JSGetQueryString('productId') || '',
            productType = JSGetQueryString('productType') || 'SKU',
            versionedAttributeId = JSGetQueryString('attributeVersionId') || '';

        me.tbar = [
            {
                xtype: 'button',
                iconCls: 'icon_save',
                text: i18n.getKey('保存'),
                itemId: 'saveBtn',
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        tools = btn.ownerCt,
                        isEnabled = tools.getComponent('isEnabled'),
                        form = me.getComponent('form'),
                        isDisabled = form.isDisabled()
                    ;
                    form.setDisabled(false);
                    if (form.isValid()) {
                        var formValue = form.getValue(),
                            url = adminPath + 'api/minimumOrderQuantityConfigs' + (me.queryId ? `/${me.queryId}` : '');

                        formValue['attributePreProcessConfigs'] = [
                            productPartPriceController['changeAttribute'],
                        ];

                        var result = {
                            _id: me.queryId,
                            clazz: 'com.qpp.cgp.domain.product.moq.MinimumOrderQuantityConfig',
                            enable: isEnabled.getValue(),
                            product: {
                                id: productId,
                                type: productType,
                                clazz: "com.qpp.cgp.domain.product.ConfigurableProduct"
                            },
                            minimumOrderQuantity: formValue
                        }

                        if (versionedAttributeId) {
                            result['versionedAttribute'] = {
                                _id: versionedAttributeId,
                                clazz: "com.qpp.cgp.domain.product.attribute.VersionedProductAttribute"
                            }
                        }

                        productPartPriceController.asyncEditQuery(url, result, me.queryId, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    JSOpen({
                                        id: 'productdescription',
                                        url: path + 'partials/product/minimumorderquantityconfig/minimumorderquantityconfig.html' +
                                            '?productId=' + productId +
                                            '&productType=' + productType,
                                        title: i18n.getKey('最小订购数量策略') + '(' + productId + ')',
                                        refresh: true
                                    });
                                }
                            }
                        });
                        form.setDisabled(isDisabled);
                    } else {
                        isDisabled && Ext.Msg.alert(i18n.getKey('提示'), i18n.getKey('请完备必填项'));
                        isEnabled.setValue(true);
                        isEnabled.toggleBGImage();
                    }
                }
            },
            {
                xtype: 'button',
                iconCls: 'icon_test',
                itemId: 'testBtn',
                text: i18n.getKey('测试'),
                handler: function (btn) {
                    Ext.create('Ext.window.Window', {
                        layout: 'fit',
                        modal: true,
                        constrain: true,
                        title: i18n.getKey('测试'),
                        items: [
                            {
                                xtype: 'errorstrickform',
                                itemId: 'form',
                                defaults: {
                                    margin: '10 25 5 25',
                                },
                                layout: 'vbox',
                                items: [
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('propertyModelId'),
                                        allowBlank: false,
                                        name: 'propertyModelId',
                                        itemId: 'propertyModelId',
                                    },
                                    {
                                        xtype: 'textfield',
                                        hidden: true,
                                        fieldLabel: i18n.getKey('minimumOrderQuantityConfigs'),
                                        name: 'minimumOrderQuantityConfigs',
                                        itemId: 'minimumOrderQuantityConfigs',
                                        value: me.queryId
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
                                        value = form.getValue(),
                                        {propertyModelId, minimumOrderQuantityConfigs} = value,
                                        url = adminPath + `api/minimumOrderQuantityConfigs/${minimumOrderQuantityConfigs}/calculateMoq?propertyModelId=${propertyModelId}`,
                                        result = 1,
                                        controller = Ext.create('CGP.productpartprice.controller.Controller');

                                    if (form.isValid()) {
                                        if (minimumOrderQuantityConfigs) {
                                            const data = controller.getQuery(url);
                                            data && controller.createTestResultWindow(data, 'moqQty');
                                            win.close();
                                        } else {
                                            Ext.Msg.alert(i18n.getKey('提示'), i18n.getKey('请先提交保存策略配置!'));
                                        }
                                    }
                                }
                            }
                        },
                    }).show();
                }
            },
            {
                xtype: 'button',
                text: '<font style="text-decoration: none;color:blue">' + i18n.getKey('获取propertyModelId') + '</font>',
                tooltip: '跳转至验证产品属性配置表单',
                componentCls: "btnOnlyIcon",
                handler: function () {
                    var attributeVersionId = JSGetQueryString('attributeVersionId')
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
            {
                xtype: 'displayfield',
                labelWidth: 85,
                margin: '0 0 0 30',
                fieldLabel: i18n.getKey('是否启用策略'),
            },
            {
                xtype: 'togglebutton',
                itemId: 'isEnabled',
                value: true,
                handler: function (btn) {
                    var tools = btn.ownerCt,
                        me = tools.ownerCt,
                        value = btn.getValue(),
                        testBtn = tools.getComponent('testBtn'),
                        form = me.getComponent('form')

                    form.setDisabled(!value);
                    btn.setTooltip((value ? '启用' : '禁用') + '_最小购买数量策略');
                    testBtn.setDisabled(!value);
                },
            },
        ]
        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '10 25 5 25',
                    width: 400,
                    allowBlank: false,
                },
                items: [
                    {
                        xtype: 'combo',
                        name: 'clazz',
                        itemId: 'clazz',
                        fieldLabel: i18n.getKey('选择订购策略'),
                        editable: false,
                        displayField: 'key',
                        valueField: 'value',
                        value: 'com.qpp.cgp.domain.product.moq.FixOrderQuantity',
                        store: {
                            fields: ['key', 'value'],
                            data: [
                                {
                                    key: '固定订购策略',
                                    value: 'com.qpp.cgp.domain.product.moq.FixOrderQuantity'
                                },
                                {
                                    key: '属性订购策略',
                                    value: 'com.qpp.cgp.domain.product.moq.AttributeMatchOrderQuantity'
                                }
                            ]
                        },
                        listeners: {
                            change: function (combo, newValue) {
                                var form = me.getComponent('form'),
                                    qty = form.getComponent('qty'),
                                    value = combo.getValue(),
                                    items = form.getComponent('items'),
                                    isFix = value === 'com.qpp.cgp.domain.product.moq.FixOrderQuantity',
                                    compArray = [
                                        {
                                            comp: qty,
                                            visible: isFix,
                                            disabled: !isFix,
                                        },
                                        {
                                            comp: items,
                                            visible: !isFix,
                                            disabled: isFix,
                                        }
                                    ]

                                compArray.forEach(function (item) {
                                    var {comp, visible, disabled} = item;
                                    comp.setVisible(visible);
                                    comp.setDisabled(disabled);
                                });
                            }
                        }
                    },
                    {
                        xtype: 'numberfield',
                        itemId: 'qty',
                        name: 'qty',
                        minValue: 1,
                        fieldLabel: i18n.getKey('固定订单数量'),
                    },
                    {
                        xtype: 'gridfieldwithcrudv2',
                        hidden: true,
                        disabled: true,
                        hideLabel: true,
                        allowBlank: false,
                        isValidForItems: true,
                        itemId: 'items',
                        name: 'items',
                        width: 800,
                        fieldLabel: i18n.getKey('匹配项'),
                        winConfig: {
                            formConfig: {
                                defaults: {
                                    allowBlank: false,
                                    width: 400
                                },
                                items: [
                                    {
                                        xtype: 'textfield',
                                        name: '_id',
                                        itemId: '_id',
                                        hidden: true,
                                        allowBlank: true,
                                        fieldLabel: i18n.getKey('id'),
                                    },
                                    {
                                        xtype: 'textfield',
                                        name: 'clazz',
                                        itemId: 'clazz',
                                        hidden: true,
                                        allowBlank: true,
                                        fieldLabel: i18n.getKey('clazz'),
                                        diyGetValue: function () {
                                            return 'com.qpp.cgp.domain.product.moq.AttributeMatchItem';
                                        }
                                    },
                                    {
                                        xtype: 'numberfield',
                                        name: 'qty',
                                        itemId: 'qty',
                                        minValue: 1,
                                        fieldLabel: i18n.getKey('数量')
                                    },
                                    {
                                        xtype: 'textarea',
                                        name: 'description',
                                        itemId: 'description',
                                        allowBlank: true,
                                        fieldLabel: i18n.getKey('描述')
                                    },
                                    {
                                        xtype: 'uxfieldset',
                                        width: 800,
                                        name: 'condition',
                                        itemId: 'condition',
                                        isSimple: true,
                                        autoScroll: false,
                                        margin: '10 25 10 25',
                                        diyGetValue: function () {
                                            const me = this,
                                                simple = me.getComponent('simple');
                                            return simple.diyGetValue();
                                        },
                                        diySetValue: function (data) {
                                            const me = this,
                                                simple = me.getComponent('simple');

                                            simple.diySetValue(data)
                                        },
                                        title: i18n.getKey('属性匹配条件'),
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
                                                        skuAttribute = productPartPriceController.getSkuAttribute(productId),
                                                        changeSkuAttributeType = productPartPriceController.changeAttributeType(skuAttribute, productPartPriceController.changeAttribute);

                                                    // 获取到已添加的属性条件
                                                    var simpleGather = [],
                                                        newGather = [];

                                                    simpleItems.forEach(item => {
                                                        simpleGather.push(item.tagId);
                                                    });

                                                    changeSkuAttributeType.forEach(skuItem => {
                                                        const {id, attribute, code} = skuItem;
                                                        if (!simpleGather.includes(id)) {
                                                            newGather.push(skuItem);
                                                        }
                                                    })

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
                                                                xtype: 'grid',
                                                                itemId: 'grid',
                                                                selType: 'checkboxmodel',
                                                                store: {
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
                                                                    data: newGather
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
                                                            }
                                                        ],
                                                        bbar: {
                                                            xtype: 'bottomtoolbar',
                                                            saveBtnCfg: {
                                                                handler: function (btn) {
                                                                    const win = btn.ownerCt.ownerCt,
                                                                        grid = win.getComponent('grid');

                                                                    const getSelection = grid.getSelectionModel().getSelection();

                                                                    getSelection.forEach(item => {
                                                                        simple.add(simple.createConditionComp(item.data))
                                                                    })

                                                                    win.close();
                                                                }
                                                            }
                                                        }
                                                    }).show();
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
                                                createConditionComp: function (item) {
                                                    const {code, id, attribute} = item;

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
                                                },
                                                isValid: function () {
                                                    var me = this,
                                                        items = me.items.items;
                                                    return items?.every(item => {
                                                        var comp = item.getComponent(item.code);

                                                        return comp?.isValid ? comp.isValid() === true : true;
                                                    })
                                                },
                                                getName: function () {
                                                    var me = this;
                                                    return me?.name;
                                                },
                                                validate: function () {
                                                    var me = this;
                                                    return me?.isValid();
                                                },
                                                getErrors: function () {
                                                    return '不允许为空';
                                                },
                                                clearInfo: function (comp) {
                                                    const items = comp.items.items;
                                                    items.forEach(item => {
                                                        item.removeAll();
                                                    })
                                                },
                                                getFieldLabel: function () {
                                                    var me = this;
                                                    return me?.title;
                                                },
                                                diySetValue: function (data) {
                                                    const _me = this,
                                                        singleAttributePredicates = data?.singleAttributePredicates || [],
                                                        skuAttribute = productPartPriceController.getSkuAttribute(productId),
                                                        changeSkuAttribute = productPartPriceController.changeAttributeType(skuAttribute, productPartPriceController.changeAttribute);

                                                    // 通过id获取属性值
                                                    singleAttributePredicates.forEach(item => {
                                                        // 通过价格表的attributeId找到该属性数据
                                                        changeSkuAttribute.forEach(skuAttributeItem => {
                                                            const {code} = skuAttributeItem;
                                                            if (item.attributeCode === code) {
                                                                _me.add(_me.createConditionComp(skuAttributeItem));
                                                                const comp = _me.getComponent(code);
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
                                            },
                                        ]
                                    },
                                ]
                            },
                        },
                        gridConfig: {
                            tbar: {
                                hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
                            },
                            store: {
                                fields: [
                                    {
                                        name: 'qty',
                                        type: 'int'
                                    },
                                    {
                                        name: '_id',
                                        type: 'textfield'
                                    },
                                    {
                                        name: 'clazz',
                                        type: 'string'
                                    },
                                    {
                                        name: 'condition',
                                        type: 'object'
                                    },
                                    {
                                        name: 'description',
                                        type: 'string'
                                    },
                                ],
                                data: []
                            },
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    tdCls: 'vertical-middle',
                                    width: 45
                                },
                                {
                                    text: i18n.getKey('qty'),
                                    dataIndex: 'qty',
                                },
                                {
                                    text: i18n.getKey('description'),
                                    dataIndex: 'description',
                                },
                                {
                                    text: i18n.getKey('condition'),
                                    dataIndex: 'condition',
                                    flex: 1,
                                    renderer: function (value) {
                                        if (value) {
                                            var ind = 1,
                                                array = [],
                                                {singleAttributePredicates} = value;
                                            singleAttributePredicates.forEach((conditionItem, index) => {
                                                const {attributeCode} = conditionItem,
                                                    attributeValue = productPartPriceController.getSkuInfo(productId, [attributeCode]),
                                                    attributeInfo = {
                                                        data: productPartPriceController.changeAttributeType(attributeValue, productPartPriceController.changeAttribute)[0]
                                                    }

                                                array.push(productPartPriceController.transitionConditionInfo(attributeInfo, conditionItem));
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
                                        }
                                    }
                                },
                            ],
                        },
                    }
                ]
            }
        ];
        me.callParent();
        me.on('afterrender', function () {
            var form = me.getComponent('form'),
                tools = me.getDockedItems('toolbar[dock="top"]')[0],
                isEnabled = tools.getComponent('isEnabled'),
                url = adminPath + 'api/minimumOrderQuantityConfigs/product/' + productId + (versionedAttributeId ? `/${versionedAttributeId}` : ''),
                queryData = productPartPriceController.getQuery(url);

            if (!Ext.Object.isEmpty(queryData)) {
                const {enable} = queryData;
                me.queryId = queryData['_id'];

                me.setValue(queryData['minimumOrderQuantity']);

                isEnabled.setValue(enable);
                isEnabled.toggleBGImage();
                isEnabled.handler(isEnabled);
            }
        })
    },
    getValue: function () {
        var me = this,
            form = me.getComponent('form');

        return form.getValue();
    },
    setValue: function (data) {
        var me = this,
            form = me.getComponent('form');

        return form.setValue(data);
    },
    isValid: function (comp) {
        var items = comp.items.items;
        return items.every(item => {
            return item.isValid() === true;
        })
    },
});
