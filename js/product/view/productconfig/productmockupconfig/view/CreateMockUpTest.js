/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpTest', {
    extend: 'Ext.window.Window',
    alias: 'widget.create_mockup_test',
    title: i18n.getKey('测试mockup配置'),
    width: 450,
    modal: true,
    layout: 'fit',
    productId: null,
    propertyModelId: null,
    productConfigMockupId: null,
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
            {productId, productConfigMockupId} = me,//
            orderStore = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.Order', {
                params: {
                    filter: Ext.JSON.encode([
                        {
                            "name": "website.id",
                            "value": 11,
                            "type": "number"
                        },
                        {
                            "name": "product.id",
                            "value": productId,
                            "type": "number"
                        },
                    ])
                }
            }),
            mockUpStore = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.MockUpConfigStore', {
                params: {
                    filter: Ext.JSON.encode([
                        {
                            "name": "productConfigMockupId",
                            "value": +productConfigMockupId,
                            "type": "number"
                        },
                    ])
                }
            });

        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '10 25 5 25',
                    width: 350,
                    allowBlank: false,
                },
                items: [
                    {
                        xtype: 'radiogroup',
                        width: '100%',
                        itemId: 'radioGroup',
                        items: [
                            {
                                boxLabel: '执行配置测试',
                                name: 'test',
                                inputValue: 'config',
                                checked: true
                            },
                            {
                                boxLabel: '执行效果测试',
                                name: 'test',
                                inputValue: 'result',
                            },
                        ],
                        listeners: {
                            change: function (radioGroup, newValue, oldValue) {
                                const fieldcontainer = radioGroup.ownerCt,
                                    test = newValue['test'],
                                    productMockUpId = fieldcontainer.getComponent('productMockUpId'),
                                    productInstanceId = fieldcontainer.getComponent('productInstanceId');

                                productMockUpId.setVisible(test === 'config');
                                productMockUpId.setDisabled(test !== 'config');
                                productInstanceId.setVisible(test === 'result');
                                productInstanceId.setDisabled(test !== 'result');
                            }
                        }
                    },
                    {
                        xtype: 'fieldcontainer',
                        name: 'productMockUpId',
                        itemId: 'productMockUpId',
                        defaults: {
                            margin: '10 25 5 25',
                            width: 350,
                            allowBlank: false,
                        },
                        diyGetValue: function () {
                            var result = {},
                                me = this,
                                itmes = me.items.items;

                            itmes.forEach(item => {
                                var {name} = item;
                                result[name] = item.getValue();
                            })
                            return result;
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                margin: '10 25 5 25',
                                fieldLabel: i18n.getKey('propertyModelId'),
                                name: 'propertyModelId',
                                itemId: 'propertyModelId',
                                allowBlank: false,
                                value: me.propertyModelId
                            },
                            {
                                xtype: 'combo',
                                name: 'type',
                                itemId: 'type',
                                isLike: false,
                                editable: false,
                                store: {
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'single',
                                            display: '单个mockup'
                                        },
                                        {
                                            value: 'all',
                                            display: '全部mock'
                                        }
                                    ]
                                },
                                valueField: 'value',
                                displayField: 'display',
                                fieldLabel: i18n.getKey('测试策略'),
                                value: 'all',
                                listeners: {
                                    change: function (combo, value) {
                                        var productMockUpId = combo.ownerCt,
                                            mockup = productMockUpId.getComponent('mockup');

                                        mockup.setVisible(value === 'single');
                                        mockup.setDisabled(value !== 'single');
                                    }
                                }
                            },
                            {
                                xtype: 'gridcombo',
                                name: 'mockup',
                                itemId: 'mockup',
                                hidden: true,
                                disabled: true,
                                editable: false,
                                allowBlank: false,
                                multiSelect: false,
                                matchFieldWidth: false,
                                fieldLabel: i18n.getKey('mockup'),
                                displayField: 'templateCode',
                                valueField: '_id',
                                store: mockUpStore,
                                gridCfg: {
                                    store: mockUpStore,
                                    height: 400,
                                    autoScroll: true,
                                    width: 800,
                                    columns: [
                                        {
                                            xtype: 'imagecolumn',
                                            dataIndex: 'previewUrl',
                                            width: 150,
                                            text: i18n.getKey('预览图'),
                                            //订单的缩略图特殊位置
                                            buildUrl: function (value, metadata, record) {
                                                return imageServer + value;
                                            },
                                            //订单的缩略图特殊位置
                                            buildPreUrl: function (value, metadata, record) {
                                                return imageServer + value;
                                            },
                                            buildTitle: function (value, metadata, record) {
                                                var imageName = record.get('templateCode');
                                                return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                            },
                                        },
                                        {
                                            text: i18n.getKey('status'),
                                            width: 200,
                                            dataIndex: 'draft',
                                            renderer: function (value, metadata, record) {
                                                return value ? '草稿' : '完备';
                                            }
                                        },
                                        {
                                            width: 100,
                                            dataIndex: 'sortOrder',
                                            text: i18n.getKey('序号'),
                                        },
                                        {
                                            text: i18n.getKey('模板'),
                                            width: 200,
                                            dataIndex: 'templateCode',
                                        },
                                        {
                                            text: i18n.getKey('显示名称'),
                                            flex: 1,
                                            dataIndex: 'name',
                                        },
                                    ],
                                    bbar: Ext.create('Ext.PagingToolbar', {
                                        store: mockUpStore,
                                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                        emptyMsg: i18n.getKey('noData')
                                    })
                                },
                            },
                        ]
                    },
                    {
                        xtype: 'fieldcontainer',
                        name: 'productInstanceId',
                        itemId: 'productInstanceId',
                        hidden: true,
                        disabled: true,
                        defaults: {
                            margin: '10 25 5 25',
                            width: 350,
                            allowBlank: false,
                        },
                        diyGetValue: function () {
                            var me = this,
                                productInstance = me.getComponent('productInstanceId');

                            return productInstance ? productInstance.getValue() : '';
                        },
                        items: [
                            {
                                xtype: 'gridcombo',
                                itemId: 'order',
                                editable: false,
                                allowBlank: false,
                                multiSelect: false,
                                matchFieldWidth: false,
                                fieldLabel: i18n.getKey('orderNumber'),
                                displayField: 'orderNumber',
                                valueField: 'orderNumber',
                                store: orderStore,
                                diyGetValue: function () {
                                    const me = this,
                                        result = [];

                                    Object.values(me.getValue()).forEach(item => {
                                        result.push(item['id'])
                                    })
                                    return result
                                },
                                filterCfg: {
                                    layout: {
                                        type: 'column'
                                    },
                                    defaults: {
                                        margin: '5 0 5 0',
                                        isLike: false,
                                    },
                                    items: [
                                       /* {
                                            xtype: 'numberfield',
                                            fieldLabel: i18n.getKey('id'),
                                            isLock: true,
                                            name: '_id',
                                            itemId: '_id',
                                        },*/
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('orderNumber'),
                                            isLock: false,
                                            name: 'orderNumber',
                                            itemId: 'orderNumber',
                                        },

                                    ]
                                },
                                gridCfg: {
                                    store: orderStore,
                                    height: 350,
                                    autoScroll: true,
                                    width: 800,
                                    columns: [
                                        {
                                            text: i18n.getKey('id'),
                                            width: 120,
                                            dataIndex: 'id',
                                        },
                                        {
                                            text: i18n.getKey('orderNumber'),
                                            width: 150,
                                            dataIndex: 'orderNumber',
                                        },
                                        {
                                            text: i18n.getKey('orderType'),
                                            dataIndex: 'type',
                                            itemId: 'orderType',
                                            width: 100,
                                            renderer: function (value, metadata) {
                                                var valueMapping = {
                                                    'NORMAL': '普通订单',
                                                    'PARTNER_SAMPLE': 'SAMPLE订单',
                                                    'ONE_DRAGON': '一条龙订单'
                                                };

                                                metadata.style = 'color:red';
                                                return valueMapping[value];
                                            }
                                        },
                                        {
                                            text: i18n.getKey('status'),
                                            dataIndex: 'status',
                                            itemId: 'status',
                                            flex: 1,
                                            renderer: function (value) {
                                                return i18n.getKey(value['name']);
                                            }
                                        }
                                    ],
                                    bbar: Ext.create('Ext.PagingToolbar', {
                                        store: orderStore,
                                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                        emptyMsg: i18n.getKey('noData')
                                    })
                                },
                                listeners: {
                                    change: function (combo, value) {
                                        var me = this,
                                            fieldcontainer = me.ownerCt,
                                            orderValue = me.diyGetValue()[0];

                                        // 第一层
                                        if (orderValue) {
                                            const orderLineItemStore = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.OrderLineItem', {
                                                    orderId: orderValue,
                                                }),
                                                orderLineItem = fieldcontainer.getComponent('orderLineItem'),
                                                productInstanceId = fieldcontainer.getComponent('productInstanceId');

                                            if (orderLineItem) {
                                                fieldcontainer.remove(orderLineItem);
                                                fieldcontainer.remove(productInstanceId);
                                            }

                                            fieldcontainer.add(
                                                {
                                                    xtype: 'gridcombo',
                                                    itemId: 'orderLineItem',
                                                    editable: false,
                                                    allowBlank: false,
                                                    multiSelect: false,
                                                    matchFieldWidth: false,
                                                    fieldLabel: i18n.getKey('orderLineItem'),
                                                    displayField: 'productName',
                                                    valueField: 'id',
                                                    store: orderLineItemStore,
                                                    diyGetValue: function () {
                                                        const me = this,
                                                            result = [];

                                                        Object.values(me.getValue()).forEach(item => {
                                                            result.push(item['productInstance'])
                                                        })
                                                        return result
                                                    },
                                                    gridCfg: {
                                                        store: orderLineItemStore,
                                                        height: 280,
                                                        autoScroll: true,
                                                        width: 600,
                                                        columns: [
                                                            {
                                                                text: i18n.getKey('id'),
                                                                width: 120,
                                                                dataIndex: 'id',
                                                            },
                                                            {
                                                                xtype: 'imagecolumn',
                                                                tdCls: 'vertical-middle',
                                                                width: 150,
                                                                dataIndex: 'thumbnailInfo',
                                                                text: i18n.getKey('thumbnail'),
                                                                //订单的缩略图特殊位置
                                                                buildUrl: function (value, metadata, record) {
                                                                    var thumbnail = value['thumbnail'];
                                                                    return projectThumbServer + thumbnail;
                                                                },
                                                                //订单的缩略图特殊位置
                                                                buildPreUrl: function (value, metadata, record) {
                                                                    var thumbnail = value['thumbnail'];
                                                                    return projectThumbServer + thumbnail + `/100/100/png`;
                                                                },
                                                                buildTitle: function (value, metadata, record) {
                                                                    var source = value['source'];
                                                                    return i18n.getKey('查看') + ` < ${source} > ` + i18n.getKey('预览图');
                                                                },
                                                            },
                                                            {
                                                                dataIndex: 'productName',
                                                                text: i18n.getKey('productInfo'),
                                                                flex: 1,
                                                                autoWidthComponents: true,
                                                                xtype: 'componentcolumn',
                                                                renderer: function (value, metadata, record) {
                                                                    var model = record.get('productModel');
                                                                    var sku = record.get("productSku");
                                                                    var uploadFiles = record.get('uploadFiles'),
                                                                        items = [];
                                                                    if (Ext.isEmpty(record.get('materialPath'))) {
                                                                        items = [
                                                                            {
                                                                                title: i18n.getKey('product') + i18n.getKey('name'),
                                                                                value: value
                                                                            },
                                                                            {
                                                                                title: 'Sku',
                                                                                value: sku
                                                                            }
                                                                        ];
                                                                    } else {
                                                                        items = [
                                                                            {
                                                                                title: i18n.getKey('materialName'),
                                                                                value: record.get('material').name
                                                                            },
                                                                            {
                                                                                title: i18n.getKey('material') + i18n.getKey('id'),
                                                                                value: record.get('material')._id
                                                                            },
                                                                            {
                                                                                title: i18n.getKey('material') + i18n.getKey('path'),
                                                                                value: record.get('materialPath')
                                                                            }];
                                                                    }
                                                                    if (uploadFiles.length > 0) {
                                                                        var links = [];
                                                                        for (var i = 0; i < uploadFiles.length; i++) {
                                                                            var uploadFile = uploadFiles[i];
                                                                            links.push('<li><a target="_blank" href="' + imageServer + uploadFile.name + '">' + uploadFile.originalFileName + '</a></ol>');
                                                                        }
                                                                        items.push({
                                                                            title: i18n.getKey('userCustomFile'),
                                                                            value: '<ol>' + links.join('<br/>' + '</ol>')
                                                                        });
                                                                    }
                                                                    return JSCreateHTMLTable(items);
                                                                }
                                                            },
                                                        ],
                                                    },
                                                    listeners: {
                                                        change: function (combo, value) {
                                                            var me = this,
                                                                fieldcontainer = me.ownerCt,
                                                                productInstanceValue = me.diyGetValue()[0],
                                                                productInstanceId = fieldcontainer.getComponent('productInstanceId');

                                                            if (productInstanceId) {
                                                                fieldcontainer.remove(productInstanceId);
                                                            }

                                                            // 第二层
                                                            if (productInstanceValue) {
                                                                const {_id} = productInstanceValue;
                                                                fieldcontainer.add(
                                                                    {
                                                                        xtype: 'textfield',
                                                                        fieldLabel: i18n.getKey('productInstanceId'),
                                                                        name: 'productInstanceId',
                                                                        itemId: 'productInstanceId',
                                                                        value: _id,
                                                                        readOnly: true,
                                                                        allowBlank: false,
                                                                        fieldStyle: 'background-color: silver',
                                                                    },
                                                                )
                                                            }
                                                        }
                                                    }
                                                }
                                            )
                                        }
                                    }
                                }
                            },
                        ],
                    },
                ]
            }
        ];
        me.bbar = {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                text: i18n.getKey('执行测试'),
                getTestResult: function (selectValue, form) {
                    const selectType = {
                            config: {
                                url: function () {
                                    var comp = form.getComponent('productMockUpId'),
                                        value = comp.diyGetValue(),
                                        {type, mockup, propertyModelId} = value,
                                        typeGather = {
                                            single: function () {
                                                var productMockUpId = Object.keys(mockup)[0];
                                                return adminPath + `api/mockupGenerateConfigs/test/${productMockUpId}?propertyModelId=${propertyModelId}&productConfigMockupId=${productConfigMockupId}`
                                            },
                                            all: function () {
                                                return adminPath + `api/mockupGenerateConfigs/test?propertyModelId=${propertyModelId}&productConfigMockupId=${productConfigMockupId}`
                                            }
                                        }

                                    return typeGather[type]();
                                }()
                            },
                            result: {
                                url: function () {
                                    var comp = form.getComponent('productInstanceId'),
                                        value = comp.diyGetValue();
                                    return adminPath + `api/productInstance/${value}/mockupImages`
                                }()
                            }
                        },
                        {url} = selectType[selectValue];

                    return controller.getQuery(url);
                },
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        form = me.getComponent('form'),
                        radioGroup = form.getComponent('radioGroup'),
                        selectValue = radioGroup.getValue()['test'];

                    if (form.isValid()) {
                        var result = btn.getTestResult(selectValue, form),
                            win = Ext.create('Ext.window.Window', {
                                layout: 'fit',
                                modal: true,
                                constrain: true,
                                width: 800,
                                maxHeight: 520,
                                title: i18n.getKey('执行结果'),
                                items: [
                                    {
                                        xtype: 'grid',
                                        itemId: 'resultGrid',
                                        maxHeight: 500,
                                        diySetValue: function (data) {
                                            var grid = this;
                                            grid.store.proxy.data = data;
                                            grid.store.load();
                                        },
                                        store: {
                                            fields: [
                                                'displayName',
                                                'fileName',
                                                'id',
                                                'sortOrder',
                                                'status',
                                                'tempFileName',
                                            ],
                                            proxy: {
                                                type: 'pagingmemory',
                                                data: []
                                            },
                                        },
                                        hidden: true,
                                        columns: [
                                            {
                                                xtype: 'rownumberer',
                                                tdCls: 'vertical-middle',
                                                width: 45
                                            },
                                            {
                                                xtype: 'imagecolumn',
                                                dataIndex: 'fileName',
                                                width: 100,
                                                buildUrl: function (value, metadata, record) {
                                                    return imageServer + controller.extractFileName(value);
                                                },
                                                buildPreUrl: function (value, metadata, record) {
                                                    return imageServer + controller.extractFileName(value);
                                                },
                                                buildTitle: function (value, metadata, record) {
                                                    var imageName = record.get('displayName');
                                                    return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                                },
                                            },
                                            {
                                                dataIndex: 'displayName',
                                                width: 250,
                                                text: i18n.getKey('displayName'),
                                            },
                                            {
                                                dataIndex: 'sortOrder',
                                                flex: 1,
                                                text: i18n.getKey('sortOrder'),
                                            },
                                        ],
                                    },
                                    {
                                        xtype: 'tabpanel',
                                        layout: 'fit',
                                        itemId: 'configGrid',
                                        store: {
                                            fields: [
                                                'name',
                                                'outputFormat',
                                                '_id',
                                                {
                                                    name: 'isValid',
                                                    type: 'boolean'
                                                },
                                                'templateCode',
                                                'expressionError',
                                                'productConfigMockupId',
                                                'sortOrder',
                                                'previewUrl',
                                                {
                                                    name: 'group',
                                                    type: 'string',
                                                    convert: function (value, record) {
                                                        var isValid = record.get('isValid'),
                                                            expressionError = record.get('expressionError'),
                                                            isValidGather = {
                                                                true: function () {
                                                                    return '生效';
                                                                },
                                                                false: function () {
                                                                    return expressionError ? '表达式出错' : '不生效'
                                                                }
                                                            }

                                                        return isValidGather[isValid]();
                                                    }
                                                }
                                            ],
                                            proxy: {
                                                type: 'pagingmemory',
                                                data: []
                                            },
                                        },
                                        diySetValue: function (data) {
                                            var me = this,
                                                takeEffect = me.getComponent('takeEffect'),
                                                noTakeEffect = me.getComponent('noTakeEffect'),
                                                expressionError = me.getComponent('expressionError');

                                            data.forEach(item => {
                                                if (item.isValid) {
                                                    var takeEffectGrid = takeEffect.getComponent('configGrid');
                                                    takeEffectGrid.store.proxy.data.push(item);
                                                    takeEffectGrid.store.load();
                                                } else {
                                                    if (item.expressionError) {
                                                        var expressionErrorGrid = expressionError.getComponent('configGrid');
                                                        expressionErrorGrid.store.proxy.data.push(item);
                                                        expressionErrorGrid.store.load();
                                                    } else {
                                                        var noTakeEffectGrid = noTakeEffect.getComponent('configGrid');
                                                        noTakeEffectGrid.store.proxy.data.push(item);
                                                        noTakeEffectGrid.store.load();
                                                    }
                                                }
                                            })
                                        },
                                        items: [
                                            {
                                                xtype: 'panel',
                                                itemId: 'takeEffect',
                                                layout: 'fit',
                                                title: i18n.getKey('执行生效'),
                                                items: [
                                                    {
                                                        xtype: 'grid',
                                                        itemId: 'configGrid',
                                                        maxHeight: 500,
                                                        store: {
                                                            fields: [
                                                                'name',
                                                                'outputFormat',
                                                                '_id',
                                                                {
                                                                    name: 'isValid',
                                                                    type: 'boolean'
                                                                },
                                                                'templateCode',
                                                                'expressionError',
                                                                'productConfigMockupId',
                                                                'sortOrder',
                                                                'previewUrl',
                                                                {
                                                                    name: 'group',
                                                                    type: 'string',
                                                                    convert: function (value, record) {
                                                                        var isValid = record.get('isValid'),
                                                                            expressionError = record.get('expressionError'),
                                                                            isValidGather = {
                                                                                true: function () {
                                                                                    return '生效';
                                                                                },
                                                                                false: function () {
                                                                                    return expressionError ? '表达式出错' : '不生效'
                                                                                }
                                                                            }

                                                                        return isValidGather[isValid]();
                                                                    }
                                                                }
                                                            ],
                                                            proxy: {
                                                                type: 'pagingmemory',
                                                                data: []
                                                            },
                                                        },
                                                        columns: [
                                                            {
                                                                xtype: 'rownumberer',
                                                                tdCls: 'vertical-middle',
                                                                width: 45
                                                            },
                                                            {
                                                                xtype: 'componentcolumn',
                                                                text: i18n.getKey('执行是否生效'),
                                                                dataIndex: 'isValid',
                                                                renderer: function (value, m, record) {
                                                                    var grouping = record.get('group'),
                                                                        statusText = {
                                                                            true: {
                                                                                color: 'green',
                                                                                text: '生效'
                                                                            },
                                                                            false: {
                                                                                color: 'red',
                                                                                text: grouping
                                                                            },
                                                                        },
                                                                        statusValue = statusText[value],
                                                                        errorMsg = record.get('expressionError');

                                                                    return {
                                                                        xtype: 'fieldcontainer',
                                                                        layout: 'hbox',
                                                                        items: [
                                                                            {
                                                                                xtype: 'displayfield',
                                                                                value: JSCreateFont(statusValue['color'], true, statusValue['text'])
                                                                            },
                                                                            {
                                                                                xtype: 'button',
                                                                                componentCls: "btnOnlyIcon",
                                                                                hidden: value,
                                                                                iconCls: 'icon_errorInfo', //your iconCls here
                                                                                tooltip: errorMsg || '执行条件未生效!'
                                                                            }
                                                                        ]
                                                                    }
                                                                }
                                                            },
                                                            {
                                                                xtype: 'imagecolumn',
                                                                dataIndex: 'previewUrl',
                                                                width: 100,
                                                                text: i18n.getKey('预览图'),
                                                                buildUrl: function (value, metadata, record) {
                                                                    return imageServer + controller.extractFileName(value);
                                                                },
                                                                buildPreUrl: function (value, metadata, record) {
                                                                    return imageServer + controller.extractFileName(value);
                                                                },
                                                                buildTitle: function (value, metadata, record) {
                                                                    var imageName = record.get('name');
                                                                    return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                                                },
                                                            },
                                                            {
                                                                dataIndex: 'templateCode',
                                                                width: 150,
                                                                text: i18n.getKey('templateCode'),
                                                            },
                                                            {
                                                                dataIndex: 'name',
                                                                width: 100,
                                                                text: i18n.getKey('name'),
                                                            },
                                                            {
                                                                dataIndex: 'outputFormat',
                                                                width: 120,
                                                                text: i18n.getKey('outputFormat'),
                                                            },
                                                            {
                                                                dataIndex: 'sortOrder',
                                                                flex: 1,
                                                                text: i18n.getKey('sortOrder'),
                                                            },
                                                        ],
                                                    }
                                                ]
                                            },
                                            {
                                                xtype: 'panel',
                                                itemId: 'noTakeEffect',
                                                layout: 'fit',
                                                title: i18n.getKey('执行不生效'),
                                                items: [
                                                    {
                                                        xtype: 'grid',
                                                        itemId: 'configGrid',
                                                        maxHeight: 500,
                                                        store: {
                                                            fields: [
                                                                'name',
                                                                'outputFormat',
                                                                '_id',
                                                                {
                                                                    name: 'isValid',
                                                                    type: 'boolean'
                                                                },
                                                                'templateCode',
                                                                'expressionError',
                                                                'productConfigMockupId',
                                                                'sortOrder',
                                                                'previewUrl',
                                                                {
                                                                    name: 'group',
                                                                    type: 'string',
                                                                    convert: function (value, record) {
                                                                        var isValid = record.get('isValid'),
                                                                            expressionError = record.get('expressionError'),
                                                                            isValidGather = {
                                                                                true: function () {
                                                                                    return '生效';
                                                                                },
                                                                                false: function () {
                                                                                    return expressionError ? '表达式出错' : '不生效'
                                                                                }
                                                                            }

                                                                        return isValidGather[isValid]();
                                                                    }
                                                                }
                                                            ],
                                                            proxy: {
                                                                type: 'pagingmemory',
                                                                data: []
                                                            },
                                                        },
                                                        columns: [
                                                            {
                                                                xtype: 'rownumberer',
                                                                tdCls: 'vertical-middle',
                                                                width: 45
                                                            },
                                                            {
                                                                xtype: 'componentcolumn',
                                                                text: i18n.getKey('执行是否生效'),
                                                                dataIndex: 'isValid',
                                                                renderer: function (value, m, record) {
                                                                    var grouping = record.get('group'),
                                                                        statusText = {
                                                                            true: {
                                                                                color: 'green',
                                                                                text: '生效'
                                                                            },
                                                                            false: {
                                                                                color: 'red',
                                                                                text: grouping
                                                                            },
                                                                        },
                                                                        statusValue = statusText[value],
                                                                        errorMsg = record.get('expressionError');

                                                                    return {
                                                                        xtype: 'fieldcontainer',
                                                                        layout: 'hbox',
                                                                        items: [
                                                                            {
                                                                                xtype: 'displayfield',
                                                                                value: JSCreateFont(statusValue['color'], true, statusValue['text'])
                                                                            },
                                                                            {
                                                                                xtype: 'button',
                                                                                componentCls: "btnOnlyIcon",
                                                                                hidden: value,
                                                                                iconCls: 'icon_errorInfo', //your iconCls here
                                                                                tooltip: errorMsg || '执行条件未生效!'
                                                                            }
                                                                        ]
                                                                    }
                                                                }
                                                            },
                                                            {
                                                                xtype: 'imagecolumn',
                                                                dataIndex: 'previewUrl',
                                                                width: 100,
                                                                text: i18n.getKey('预览图'),
                                                                buildUrl: function (value, metadata, record) {
                                                                    return imageServer + controller.extractFileName(value);
                                                                },
                                                                buildPreUrl: function (value, metadata, record) {
                                                                    return imageServer + controller.extractFileName(value);
                                                                },
                                                                buildTitle: function (value, metadata, record) {
                                                                    var imageName = record.get('name');
                                                                    return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                                                },
                                                            },
                                                            {
                                                                dataIndex: 'templateCode',
                                                                width: 150,
                                                                text: i18n.getKey('templateCode'),
                                                            },
                                                            {
                                                                dataIndex: 'name',
                                                                width: 100,
                                                                text: i18n.getKey('name'),
                                                            },
                                                            {
                                                                dataIndex: 'outputFormat',
                                                                width: 120,
                                                                text: i18n.getKey('outputFormat'),
                                                            },
                                                            {
                                                                dataIndex: 'sortOrder',
                                                                flex: 1,
                                                                text: i18n.getKey('sortOrder'),
                                                            },
                                                        ],
                                                    }
                                                ]
                                            },
                                            {
                                                xtype: 'panel',
                                                itemId: 'expressionError',
                                                layout: 'fit',
                                                title: i18n.getKey('表达式出错'),
                                                items: [
                                                    {
                                                        xtype: 'grid',
                                                        itemId: 'configGrid',
                                                        maxHeight: 500,
                                                        store: {
                                                            fields: [
                                                                'name',
                                                                'outputFormat',
                                                                '_id',
                                                                {
                                                                    name: 'isValid',
                                                                    type: 'boolean'
                                                                },
                                                                'templateCode',
                                                                'expressionError',
                                                                'productConfigMockupId',
                                                                'sortOrder',
                                                                'previewUrl',
                                                                {
                                                                    name: 'group',
                                                                    type: 'string',
                                                                    convert: function (value, record) {
                                                                        var isValid = record.get('isValid'),
                                                                            expressionError = record.get('expressionError'),
                                                                            isValidGather = {
                                                                                true: function () {
                                                                                    return '生效';
                                                                                },
                                                                                false: function () {
                                                                                    return expressionError ? '表达式出错' : '不生效'
                                                                                }
                                                                            }

                                                                        return isValidGather[isValid]();
                                                                    }
                                                                }
                                                            ],
                                                            proxy: {
                                                                type: 'pagingmemory',
                                                                data: []
                                                            },
                                                        },
                                                        columns: [
                                                            {
                                                                xtype: 'rownumberer',
                                                                tdCls: 'vertical-middle',
                                                                width: 45
                                                            },
                                                            {
                                                                xtype: 'componentcolumn',
                                                                text: i18n.getKey('执行是否生效'),
                                                                dataIndex: 'isValid',
                                                                renderer: function (value, m, record) {
                                                                    var grouping = record.get('group'),
                                                                        statusText = {
                                                                            true: {
                                                                                color: 'green',
                                                                                text: '生效'
                                                                            },
                                                                            false: {
                                                                                color: 'red',
                                                                                text: grouping
                                                                            },
                                                                        },
                                                                        statusValue = statusText[value],
                                                                        errorMsg = record.get('expressionError');

                                                                    return {
                                                                        xtype: 'fieldcontainer',
                                                                        layout: 'hbox',
                                                                        items: [
                                                                            {
                                                                                xtype: 'displayfield',
                                                                                value: JSCreateFont(statusValue['color'], true, statusValue['text'])
                                                                            },
                                                                            {
                                                                                xtype: 'button',
                                                                                componentCls: "btnOnlyIcon",
                                                                                hidden: value,
                                                                                iconCls: 'icon_errorInfo', //your iconCls here
                                                                                tooltip: errorMsg || '执行条件未生效!'
                                                                            }
                                                                        ]
                                                                    }
                                                                }
                                                            },
                                                            {
                                                                xtype: 'imagecolumn',
                                                                dataIndex: 'previewUrl',
                                                                width: 100,
                                                                text: i18n.getKey('预览图'),
                                                                buildUrl: function (value, metadata, record) {
                                                                    return imageServer + controller.extractFileName(value);
                                                                },
                                                                buildPreUrl: function (value, metadata, record) {
                                                                    return imageServer + controller.extractFileName(value);
                                                                },
                                                                buildTitle: function (value, metadata, record) {
                                                                    var imageName = record.get('name');
                                                                    return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                                                },
                                                            },
                                                            {
                                                                dataIndex: 'templateCode',
                                                                width: 150,
                                                                text: i18n.getKey('templateCode'),
                                                            },
                                                            {
                                                                dataIndex: 'name',
                                                                width: 100,
                                                                text: i18n.getKey('name'),
                                                            },
                                                            {
                                                                dataIndex: 'outputFormat',
                                                                width: 120,
                                                                text: i18n.getKey('outputFormat'),
                                                            },
                                                            {
                                                                dataIndex: 'sortOrder',
                                                                flex: 1,
                                                                text: i18n.getKey('sortOrder'),
                                                            },
                                                        ],
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                ],
                                diySetValue: function (data) {
                                    var me = this,
                                        result = data,
                                        configGrid = me.getComponent('configGrid'),
                                        resultGrid = me.getComponent('resultGrid'),
                                        isConfig = selectValue === 'config',
                                        grid = isConfig ? configGrid : resultGrid;

                                    if (!isConfig) {
                                        result = [];
                                        data?.forEach(item => {
                                            if (item.status === 'SUCCESS') {
                                                result.push(item)
                                            }
                                        })
                                    }
                                    grid.setVisible(true);
                                    grid.diySetValue(result)
                                },
                                listeners: {
                                    afterrender: function (win) {
                                        win.diySetValue(result)
                                    }
                                }
                            });
                        win.show();

                    }
                }
            }
        }
        me.callParent();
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
})