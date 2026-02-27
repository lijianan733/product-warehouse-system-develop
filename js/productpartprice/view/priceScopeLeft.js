/**
 * @author xiu
 * @date 2023/8/25
 */
Ext.define('CGP.productpartprice.view.priceScopeLeft', {
    extend: 'Ext.ux.grid.GridWithCRUD',
    alias: 'widget.priceScope',
    title: 'Part列表',
    tbar: {
        height: JSGetQueryString('isCopyStrategy') !== 'true' ? 100 : 120,
        layout: {
            type: 'table',
            columns: 1
        },
        hiddenButtons: ['config', 'help', 'export', 'import'],
        btnRead: {
            xtype: 'fieldcontainer',
            name: 'btnRead',
            itemId: 'btnRead',
            layout: 'hbox',
            width: '100%',
            height: '100%',
            items: [
                {
                    xtype: 'fieldcontainer',
                    itemId: 'currencyContainer',
                    margin: '0 20 0 0',
                    layout: 'hbox',
                    items: [
                        {
                            xtype: 'displayfield',
                            itemId: 'currency',
                            name: 'currency',
                            fieldLabel: i18n.getKey('计价货币'),
                            labelWidth: 60,
                            displayValue: 'USD',
                            diySetValue: function (data) {
                                const me = this;
                                me.setValue(JSCreateFont('#000', true, data, 15));
                            },
                            listeners: {
                                afterrender: function (comp) {
                                    const
                                        controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                        {priceConfigId} = controller,
                                        getUrl = adminPath + 'api/productPriceConfigStrategys/' + priceConfigId,
                                        getData = controller.getQuery(getUrl),
                                        {currency} = getData;

                                    comp.displayValue = currency;
                                    comp.diySetValue(currency);
                                }
                            }
                        },
                        {
                            xtype: 'button',
                            text: JSCreateFont('blue', false, '修改', 12, false, true),
                            hidden: false,
                            componentCls: "btnOnlyIcon",
                            handler: function (editBtn) {
                                const tools = editBtn.ownerCt,
                                    controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                    {priceConfigId} = controller,
                                    currency = tools.getComponent('currency'),
                                    url = adminPath + 'api/productPriceConfigStrategys/' + priceConfigId;

                                Ext.create('Ext.window.Window', {
                                    itemId: "descriptionDto",
                                    title: i18n.getKey('修改_计价货币'),
                                    width: 400,
                                    layout: 'fit',
                                    modal: true,
                                    constrain: true,
                                    extraContainer: null,
                                    items: [
                                        {
                                            xtype: 'form',
                                            itemId: 'form',
                                            layout: 'hbox',
                                            diyGetValue: function () {
                                                const me = this,
                                                    result = {}
                                                ;
                                                me.items.items.forEach(item => {
                                                    const {name} = item;
                                                    result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                                })
                                                return result;
                                            },
                                            diySetValue: function (data) {
                                                const me = this;
                                                me.items.items.forEach(item => {
                                                    const {name} = item;
                                                    item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                                                })
                                            },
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
                                                    displayField: 'code',
                                                    valueField: 'code',
                                                    allowBlank: false,
                                                    value: currency.displayValue || 'USD'
                                                },
                                                {
                                                    xtype: 'displayfield',
                                                    name: 'attributePreProcessConfigs',
                                                    itemId: 'attributePreProcessConfigs',
                                                    setValue: function (data) {
                                                        const me = this;
                                                    },
                                                    getValue: function () {
                                                        return [
                                                            {
                                                                "attributeId": 22274974,
                                                                "valueType": "Number",
                                                                "attributeCode": "QPSON Card Size of Deck"
                                                            }
                                                        ];
                                                    }
                                                }
                                            ]
                                        },
                                    ],
                                    bbar: {
                                        xtype: 'bottomtoolbar',
                                        saveBtnCfg: {
                                            handler: function (btn) {
                                                const
                                                    win = btn.ownerCt.ownerCt,
                                                    form = win.getComponent('form'),
                                                    value = form.diyGetValue(),
                                                    attributePreProcessConfigs = [
                                                        {
                                                            "attributeId": 22274974,
                                                            "valueType": "Number",
                                                            "attributeCode": "QPSON Card Size of Deck"
                                                        }
                                                    ],
                                                    newAttributePreProcessConfigs = Ext.isEmpty(value['attributePreProcessConfigs']) ? attributePreProcessConfigs : value['attributePreProcessConfigs'],
                                                    newValue = {
                                                        currency: value['currency'],
                                                        attributePreProcessConfigs: newAttributePreProcessConfigs,
                                                        clazz: 'com.qpp.cgp.domain.pricing.newconfig.PriceConfigByAttrWithPart'
                                                    };
                                                controller.asyncEditQuery(url, newValue, true, function (require, success, response) {
                                                    if (success) {
                                                        var responseText = Ext.JSON.decode(response.responseText);
                                                        if (responseText.success) {
                                                            currency.displayValue = responseText.data['currency'];
                                                            currency.diySetValue(responseText.data['currency']);
                                                            win.close();
                                                        }
                                                    }
                                                });
                                            }
                                        }
                                    },
                                    listeners: {
                                        afterrender: function (comp) {
                                            const form = comp.getComponent('form'),
                                                data = controller.getQuery(url);
                                            form.diySetValue(data);
                                        }
                                    }
                                }).show()
                            }
                        },
                    ]
                },
                {
                    xtype: 'fieldcontainer',
                    itemId: 'statusContainer',
                    layout: 'hbox',
                    width: 160,
                    items: [
                        {
                            xtype: 'displayfield',
                            itemId: 'status',
                            name: 'status',
                            labelWidth: 30,
                            width: 80,
                            fieldLabel: i18n.getKey('状态'),
                            diySetValue: function () {
                                const me = this,
                                    tools = me.ownerCt,
                                    controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                    {priceConfigId} = controller,
                                    url = adminPath + 'api/priceConfigByAttrWithParts/' + priceConfigId + '/runtime/refreshStatus',
                                    statusData = controller.getQuery(url),
                                    retry = tools.getComponent('retry'),
                                    errorInfo = tools.getComponent('errorInfo'),
                                    statusGather = {
                                        SUCCESS: {
                                            text: '成功',
                                            color: 'green',
                                            buttonText: '',
                                            statusFun: function () {
                                                retry.setVisible(false);
                                                errorInfo.setVisible(false);
                                            }
                                        },
                                        FAILURE: {
                                            text: '失败',
                                            color: 'red',
                                            buttonText: '重试',
                                            statusFun: function () {
                                                errorInfo.setVisible(true);
                                                errorInfo.setTooltip(statusData['message']);
                                            }
                                        },
                                        WAITING: {
                                            text: '未生成',
                                            color: 'grey',
                                            buttonText: '重新生成',
                                            statusFun: function () {
                                                errorInfo.setVisible(false);
                                            }
                                        },
                                        RUNNING: {
                                            text: '生成中',
                                            color: 'blue',
                                            buttonText: '',
                                            statusFun: function () {
                                                retry.setVisible(false);
                                                errorInfo.setVisible(false);
                                            }
                                        },
                                    },
                                    statusInfo = statusGather[statusData?.status];

                                statusInfo.statusFun()

                                // 失败时显示重试按钮
                                if (['RUNNING', 'WAITING', 'FAILURE'].includes(statusData?.status)) {
                                    // 如果是生成中时 每隔一分钟重新获取一次状态
                                    setTimeout(() => {
                                        const newStatus = statusData?.status;
                                        me.diySetValue(newStatus);
                                    }, 60000)
                                }

                                me.setValue(JSCreateFont(statusInfo['color'], true, statusInfo.text, 15));
                                if (['RUNNING', 'WAITING', 'FAILURE'].includes(statusData?.status)) {
                                    retry.setText(JSCreateFont('blue', false, statusInfo['buttonText'], 12, false, true));
                                    retry.setVisible(true);
                                    retry.setDisabled(false);
                                }
                            },
                        },
                        {
                            xtype: 'button',
                            itemId: 'errorInfo',
                            hidden: true,
                            iconCls: 'icon_errorInfo',
                            componentCls: "btnOnlyIcon",
                        },
                        {
                            xtype: 'button',
                            itemId: 'retry',
                            text: JSCreateFont('blue', false, '重试', 12, false, true),
                            hidden: true,
                            disabled: true,
                            width: 80,
                            componentCls: "btnOnlyIcon",
                            handler: function (editBtn) {
                                const tools = editBtn.ownerCt,
                                    controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                    {priceConfigId} = controller,
                                    url = adminPath + 'api/priceConfigByAttrWithParts/' + priceConfigId + '/runtime?async=true',
                                    statusComp = tools.getComponent('status');

                                controller.asyncEditQuery(url, null, true, function (require, success, response) {
                                    if (success) {
                                        statusComp.diySetValue();
                                    }
                                })
                            },
                            listeners: {
                                afterrender: function (comp) {
                                    const tools = comp.ownerCt,
                                        statusComp = tools.getComponent('status');
                                    statusComp.diySetValue();
                                }
                            }
                        },
                    ]
                },
                {
                    xtype: 'button',
                    text: '测试',
                    margin: '0 0 0 33',
                    width: 80,
                    iconCls: 'icon_test',
                    ui: 'default-toolbar-small',
                    handler: function () {
                        const controller = Ext.create('CGP.productpartprice.controller.Controller'),
                            {productId, priceConfigId, attributeVersionId} = controller,
                            url = adminPath + 'api/priceConfigByAttrWithParts/pricing'

                        controller.cratePartTestWin({
                            url,
                            productId,
                            priceConfigId,
                            attributeVersionId
                        });
                    }
                },
            ],
        },
        btnClear: {
            xtype: 'fieldcontainer',
            name: 'btnClear',
            itemId: 'btnClear',
            layout: 'hbox',
            width: '100%',
            height: '100%',
            margin: '5 0 5 0',
            hidden: JSGetQueryString('isCopyStrategy') !== 'true',
            items: [
                {
                    xtype: 'displayfield',
                    fieldLabel: '是否启用',
                    labelWidth: 60,
                },
                {
                    xtype: 'togglebutton',
                    itemId: 'isEnabled',
                    value: JSGetQueryString('enable') === 'true',
                    text: '',
                    height: 30,
                    handler: function (btn) {
                        var tools = btn.ownerCt,
                            value = btn.getValue(),
                            controller = Ext.create('CGP.productpartprice.controller.Controller'),
                            priceConfigsData = controller.getPriceConfigsData('subCompentPriceConfigs'),
                            url = adminPath + `api/subCompentPriceConfigs/${priceConfigsData['_id']}/enable`,
                            result = {enable: value};

                        controller.asyncEditQuery(url, result, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    const data = responseText.data;
                                    console.log(data)
                                }
                            }
                        }, true)
                    },
                },
                {
                    xtype: 'button',
                    text: '执行条件',
                    width: 80,
                    margin: '0 0 0 245',
                    iconCls: 'icon_config',
                    ui: 'default-toolbar-small',
                    tooltip: '判断子产品价格是否合并到主产品中',
                    handler: function () {
                        const controller = Ext.create('CGP.productpartprice.controller.Controller'),
                            {productId, priceConfigId, materialPath, sourceBomId, targetBomId} = controller,
                            isPrice = JSGetQueryString('clazz') === 'com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig',
                            setData = controller.getPriceConfigsData(isPrice ? 'subCompentPriceConfigs' : 'subcompentcostingconfigs'),
                            priceConfigsId = setData['_id'],
                            params = {
                                productId,
                                materialPath
                            };

                        controller.createExecuteCondition(params, setData, function (value, win) {
                            const url = adminPath + `api/subCompentPriceConfigs/${priceConfigsId}/condition`;
                            controller.asyncEditQuery(url, value, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        win.close();
                                    }
                                }
                            })
                        });
                    },
                }
            ],
        },
        btnDelete: {
            xtype: 'combo',
            width: 160,
            labelWidth: 60,
            fieldLabel: i18n.getKey('计价方式'),
            hidden: !JSGetQueryString('priceType'),
            name: 'priceType',
            itemId: 'priceType',
            valueField: 'value',
            displayField: 'display',
            allowBlank: true,
            editable: false,
            store: Ext.create('Ext.data.Store', {
                fields: ['value', 'display'],
                data: [
                    {
                        value: 'UNIT',
                        display: '单价'
                    },
                    {
                        value: 'TOTAL',
                        display: '总价'
                    }
                ]
            }),
            listeners: {
                afterrender: function (comp) {
                    var priceType = JSGetQueryString('priceType')
                    comp.setValue(priceType);
                },
                change: function (comp, value, oldValue) {
                    var compId = 'randomcardconfig_edit',
                        priceType = JSGetQueryString('priceType'),
                        priceConfigId = JSGetQueryString('priceConfigId'),
                        controller = Ext.create('CGP.randomcardconfig.controller.Controller');


                    if (priceType) {
                        controller.postIframeData(compId, {
                            priceType: value,
                            priceConfigByAttrWithPartId: priceConfigId
                        });
                    }
                }
            }
        },
        btnCreate: {
            text: '添加Part',
            margin: '0 0 0 350',
            width: 80,
        },
    },
    initComponent: function () {
        const me = this,
            controller = Ext.create('CGP.productpartprice.controller.Controller'),
            {productId, priceConfigId, materialPath, sourceBomId, targetBomId, attributeVersionId} = controller,
            attribute = controller.getSkuAttribute(productId)

        var filter = [
            {
                name: 'priceConfigByAttrWithPart._id',
                value: priceConfigId,
                type: 'number',
            }
        ];

        attributeVersionId && filter.push()

        me.store = Ext.create('CGP.productpartprice.store.PartStore', {
            params: {
                filter: Ext.JSON.encode(filter)
            }
        });
        me.deleteHandler = function (view, rowIndex, colIndex, object, event, record, dom) {
            const id = record.get('_id'),
                url = adminPath + 'api/pricingTableParts/' + id;
            Ext.Msg.confirm('提示', '确定删除？', function (selector) {
                if (selector === 'yes') {
                    // 待请求
                    controller.deleteQuery(url, function () {
                        me.store.load();
                    });
                }
            });
        };
        me.winConfig = {
            resourceName: i18n.getKey('_Part'),
            formConfig: {
                items: [
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('id'),
                        name: '_id',
                        itemId: '_id',
                        hidden: true,
                        allowBlank: true,
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('clazz'),
                        name: 'clazz',
                        itemId: 'clazz',
                        hidden: true,
                        allowBlank: true,
                        value: 'com.qpp.cgp.domain.pricing.newconfig.part.PricingTablePart'
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('priceConfigByAttrWithPart'),
                        name: 'priceConfigByAttrWithPart',
                        itemId: 'priceConfigByAttrWithPart',
                        hidden: true,
                        allowBlank: true,
                        diySetValue: function (data) {
                            const me = this;
                            me.priceConfigByAttrWithPart = data;
                        },
                        diyGetValue: function () {
                            const me = this;
                            return {
                                _id: priceConfigId,
                                clazz: "com.qpp.cgp.domain.pricing.newconfig.PriceConfigByAttrWithPart"
                            };
                        }
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('名称'),
                        name: 'name',
                        itemId: 'name',
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('属性标识'),
                        hidden: true,
                        allowBlank: true,
                        name: 'conditionStrategyType',
                        itemId: 'conditionStrategyType',
                    },
                    {
                        xtype: 'multicombobox',
                        fieldLabel: i18n.getKey('关联属性'),
                        name: 'partAttributeCodes',
                        itemId: 'partAttributeCodes',
                        hidden: true,
                        editable: false,
                        allowBlank: true,
                        multiSelect: true, // 开启多选模式
                        valueField: 'conditionCode',
                        displayField: 'displayName',
                        store: {
                            fields: [
                                'id', 'displayName',
                                {
                                    name: 'attribute',
                                    type: 'object',
                                },
                                {
                                    name: 'conditionCode',
                                    type: 'number',
                                    convert: function (value, record) {
                                        var attributeValue = record.get('attribute')
                                        return attributeValue.code;
                                    }
                                }
                            ],
                            data: attribute
                        }
                    },
                ]
            },
            saveHandler: function (btn) {
                const form = btn.ownerCt.ownerCt,
                    win = form.ownerCt,
                    id = form.getComponent('_id').getValue(),
                    url = (win.createOrEdit !== 'create') ?
                        (adminPath + 'api/pricingTableParts/' + id) :
                        (adminPath + 'api/pricingTableParts');
                if (form.isValid()) {
                    const data = form.getValue();

                    // 待请求
                    controller.asyncEditQuery(url, data, win.createOrEdit !== 'create', function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                me.store.load();
                                win.close();
                            }
                        }
                    });

                }
            },
        };
        me.columns = [
            {
                xtype: 'rownumberer',
                tdCls: 'vertical-middle',
                width: 45
            },
            {
                text: i18n.getKey('名称'),
                dataIndex: 'name',
                flex: 1,
                sortable: false,
            },
            /*{
                text: i18n.getKey('相关属性'),
                dataIndex: 'partAttributeCodes',
                flex: 1,
                renderer: function (value, metadata) {
                    var array = controller.getSkuInfo(productId, value);

                    return array.reduce((m, key) => {
                        return m ? (m + ',' + key?.displayName) : (m + key?.displayName);
                    }, '');
                }
            }*/
        ];
        me.bbar = {
            xtype: 'pagingtoolbar',
            store: me.store
        }
        me.callParent();
        me.listeners = {
            select: function (rowModel, record) {
                const infoTab = rowModel.view.ownerCt.ownerCt.getComponent('priceScope');

                infoTab.refreshData(record);
            },
            // 右键点击事件处理逻辑
            itemcontextmenu: function (view, record, item, index, e) {
                // 阻止浏览器默认的右键菜单
                e.stopEvent();

                // 获取右键点击所在列头
                var menu = Ext.create('Ext.menu.Menu', {
                    items: [
                        {
                            text: '清除该part重复属性',
                            tooltip: '清除所选part拷贝导致的重复属性问题,暂时开放使用!',
                            handler: function () {
                                controller.unRepeatPartAttribute([record], function () {
                                    Ext.Msg.alert('提示', '清除成功!');
                                    me.store.load();

                                    JSSetLoading(true);
                                    // 选回原来所选位置
                                    setTimeout(() => {
                                        me.getSelectionModel().select(record?.index);
                                        JSSetLoading(false);
                                    }, 1000)
                                });
                            }
                        },
                        {
                            text: '一键清除所有part的重复属性',
                            tooltip: '一键清除拷贝导致的重复属性问题,暂时开放使用!',
                            handler: function () {
                                var pricingTablePartsData = controller.getPricingTablePartsData(priceConfigId),
                                    recordArray = pricingTablePartsData.map(item => {
                                        return new CGP.productpartprice.model.PartModel(item);
                                    })

                                controller.unRepeatPartAttribute(recordArray, function () {
                                    JSSetLoading(true);
                                    setTimeout(() => {
                                        Ext.Msg.alert('提示', '清除成功!');
                                        me.store.load();
                                        JSSetLoading(false);
                                    }, 2000)

                                    // 选回原来所选位置
                                    setTimeout(() => {
                                        me.getSelectionModel().select(record?.index);
                                    }, recordArray?.length * 1000 / 2)
                                });
                            }
                        },
                        {
                            text: '一键转换所有唯一值 (id -> code)',
                            tooltip: '一键转换唯一值,为了解决老版本以属性id不兼容现在以code作为唯一值的情况,暂时开放使用!(若无法判断错误类型请找后端同事处理)',
                            handler: function () {
                                var pricingTablePartsData = controller.getPricingTablePartsData(priceConfigId),
                                    recordArray = pricingTablePartsData.map(item => {
                                        return new CGP.productpartprice.model.PartModel(item);
                                    })

                                controller.unRepeatIdToCode(recordArray, function () {
                                    JSSetLoading(true);
                                    setTimeout(() => {
                                        Ext.Msg.alert('提示', '转换完成!');
                                        me.store.load();
                                        JSSetLoading(false);
                                    }, 2000)

                                    // 选回原来所选位置
                                    setTimeout(() => {
                                        me.getSelectionModel().select(record?.index);
                                    }, recordArray?.length * 1000 / 2);
                                });
                            }
                        },
                    ]
                });

                // 显示右键菜单
                menu.showAt(e.getXY());
            },
        };
        me.store.on('load', function () {
            me.loadStatus();
        })
    },
    loadStatus: function () {
        const me = this,
            tools = me.getDockedItems('toolbar[dock="top"]')[0],
            fieldcontainer = tools.getComponent('btnRead'),
            statusContainer = fieldcontainer.getComponent('statusContainer'),
            status = statusContainer.getComponent('status')
        ;
        status.diySetValue();
    }
})