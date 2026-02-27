/**
 * @author xiu
 * @date 2023/8/25
 */
Ext.define('CGP.productpartweight.view.priceScopeLeft', {
    extend: 'Ext.ux.grid.GridWithCRUD',
    alias: 'widget.priceScope',
    title: 'Part列表',
    tbar: {
        height: 100,
        layout: {
            type: 'table',
            columns: 1
        },
        hiddenButtons: ['delete', 'config', 'help', 'export', 'import'],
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
                            fieldLabel: i18n.getKey('计重方式'),
                            labelWidth: 60,
                            displayValue: {
                                type: 'weight',
                                mode: 'total',
                            },
                            diySetValue: function (data) {
                                const me = this,
                                    {type, mode} = data,
                                    typeGather = {
                                        weight: '称重',
                                        dimension: '体积重'
                                    },
                                    modeGather = {
                                        single: '单物品重量',
                                        total: '总重量'
                                    },
                                    typeText = typeGather[type],
                                    modeText = modeGather[mode],
                                    value = `${typeText} (${modeText})`
                                me.setValue(JSCreateFont('#000', true, value, 15));
                            },
                            listeners: {
                                afterrender: function (comp) {
                                    var controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                        {priceConfigId, productId, attributeVersionId} = controller,
                                        attributeId = attributeVersionId ? `/${attributeVersionId}` : '',
                                        getUrl = adminPath + 'api/newproductweightconfigs/product/' + productId + attributeId,
                                        getData = controller.getQuery(getUrl),
                                        {type, mode} = getData;

                                    comp.displayValue = {
                                        type: type,
                                        mode: mode,
                                    };
                                    comp.diySetValue(comp.displayValue);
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
                                    currencyContainer = editBtn.ownerCt,
                                    currency = currencyContainer.getComponent('currency'),
                                    controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                    {priceConfigId, productId, attributeVersionId} = controller,
                                    attributeId = attributeVersionId ? `/${attributeVersionId}` : '',
                                    url = adminPath + 'api/newproductweightconfigs/product/' + productId + attributeId;

                                Ext.create('Ext.window.Window', {
                                    itemId: "descriptionDto",
                                    title: i18n.getKey('修改_计重方式'),
                                    width: 400,
                                    layout: 'fit',
                                    modal: true,
                                    constrain: true,
                                    extraContainer: null,
                                    queryData: null,
                                    items: [
                                        {
                                            xtype: 'form',
                                            itemId: 'form',
                                            layout: 'vbox',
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
                                                console.log(data)
                                                me.items.items.forEach(item => {
                                                    const {name} = item;
                                                    item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                                                })
                                            },
                                            items: [
                                                {
                                                    xtype: 'combo',
                                                    itemId: 'type',
                                                    name: 'type',
                                                    fieldLabel: i18n.getKey('计重方式'),
                                                    margin: '5 25 5 25',
                                                    editable: false,
                                                    store: {
                                                        fields: [
                                                            {
                                                                name: 'key',
                                                                type: 'string'
                                                            },
                                                            {
                                                                name: 'value',
                                                                type: 'string'
                                                            },
                                                        ],
                                                        data: [
                                                            {
                                                                key: 'weight',
                                                                value: '称重'
                                                            },
                                                            {
                                                                key: 'dimension',
                                                                value: '体积重'
                                                            }
                                                        ]
                                                    },
                                                    displayField: 'value',
                                                    valueField: 'key',
                                                    allowBlank: false,
                                                    value: 'weight'
                                                },
                                                {
                                                    xtype: 'combo',
                                                    itemId: 'mode',
                                                    name: 'mode',
                                                    fieldLabel: i18n.getKey('计重结果'),
                                                    margin: '5 25 5 25',
                                                    editable: false,
                                                    store: {
                                                        fields: [
                                                            {
                                                                name: 'key',
                                                                type: 'string'
                                                            },
                                                            {
                                                                name: 'value',
                                                                type: 'string'
                                                            },
                                                        ],
                                                        data: [
                                                            {
                                                                key: 'single',
                                                                value: '单物品重量'
                                                            },
                                                            {
                                                                key: 'total',
                                                                value: '总重量'
                                                            }
                                                        ]
                                                    },
                                                    displayField: 'value',
                                                    valueField: 'key',
                                                    allowBlank: false,
                                                    value: 'total'
                                                },
                                            ]
                                        },
                                    ],
                                    bbar: {
                                        xtype: 'bottomtoolbar',
                                        saveBtnCfg: {
                                            handler: function (btn) {
                                                const
                                                    win = btn.ownerCt.ownerCt,
                                                    {queryData} = win,
                                                    form = win.getComponent('form'),
                                                    value = form.diyGetValue(),
                                                    result = Ext.Object.merge(queryData, value),
                                                    attributeId = attributeVersionId ? `/${attributeVersionId}` : '',
                                                    url = adminPath + 'api/newproductweightconfigs/' + result['_id'];

                                                controller.asyncEditQuery(url, result, true, function (require, success, response) {
                                                    if (success) {
                                                        var responseText = Ext.JSON.decode(response.responseText);
                                                        if (responseText.success) {
                                                            var data = responseText?.data;
                                                            if (data)
                                                                var {type, mode} = data;

                                                            currency.displayValue = {type, mode}
                                                            currency.diySetValue(currency.displayValue);
                                                            win.close();
                                                        }
                                                    }
                                                });
                                            }
                                        }
                                    },
                                    listeners: {
                                        afterrender: function (comp) {
                                            const form = comp.getComponent('form');

                                            comp.queryData = controller.getQuery(url)
                                            form.diySetValue(comp.queryData);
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
                                    controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                    {priceConfigId} = controller,
                                    url = adminPath + 'api/numberConfigByAttrWithPart/' + priceConfigId + '/runtime/refreshStatus',
                                    statusData = controller.getQuery(url),
                                    // statusData = {},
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
                                    statusInfo = statusGather[statusData?.status || 'FAILURE'];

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
                                    controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                    {priceConfigId} = controller,
                                    url = adminPath + 'api/numberConfigByAttrWithPart/' + priceConfigId + '/runtime?async=true',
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
            ],
        },
        btnClear: {
            xtype: 'button',
            text: '测试',
            margin: '0 0 5 350',
            width: 80,
            iconCls: 'icon_test',
            handler: function () {
                const controller = Ext.create('CGP.productpartweight.controller.Controller'),
                    {productId, priceConfigId, attributeVersionId} = controller,
                    type = 'weight',
                    url = adminPath + 'api/numberConfigByAttrWithPart/pricing'

                controller.cratePartTestWin({
                    url,
                    productId,
                    priceConfigId,
                    attributeVersionId
                });
            }
        },
        btnCreate: {
            text: '添加Part',
            margin: '0 0 0 350',
            width: 80,
        },
    },
    tbar: {
        height: JSGetQueryString('isCopyStrategy') !== 'true' ? 80 : 120,
        layout: {
            type: 'table',
            columns: 1
        },
        hiddenButtons: ['delete', 'config', 'help', 'export', 'import'],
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
                            fieldLabel: i18n.getKey('计重方式'),
                            labelWidth: 60,
                            displayValue: {
                                type: 'weight',
                                mode: 'total',
                            },
                            diySetValue: function (data) {
                                const me = this,
                                    {type, mode} = data,
                                    typeGather = {
                                        weight: '称重',
                                        dimension: '体积重'
                                    },
                                    modeGather = {
                                        single: '单物品重量',
                                        total: '总重量'
                                    },
                                    typeText = typeGather[type],
                                    modeText = modeGather[mode],
                                    value = `${typeText} (${modeText})`
                                me.setValue(JSCreateFont('#000', true, value, 15));
                            },
                            listeners: {
                                afterrender: function (comp) {
                                    var controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                        {priceConfigId, productId, attributeVersionId} = controller,
                                        attributeId = attributeVersionId ? `/${attributeVersionId}` : '',
                                        getUrl = adminPath + 'api/newproductweightconfigs/product/' + productId + attributeId,
                                        getData = controller.getQuery(getUrl),
                                        {type, mode} = getData;

                                    comp.displayValue = {
                                        type: type,
                                        mode: mode,
                                    };
                                    comp.diySetValue(comp.displayValue);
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
                                    currencyContainer = editBtn.ownerCt,
                                    currency = currencyContainer.getComponent('currency'),
                                    controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                    {priceConfigId, productId, attributeVersionId} = controller,
                                    attributeId = attributeVersionId ? `/${attributeVersionId}` : '',
                                    url = adminPath + 'api/newproductweightconfigs/product/' + productId + attributeId;

                                Ext.create('Ext.window.Window', {
                                    itemId: "descriptionDto",
                                    title: i18n.getKey('修改_计重方式'),
                                    width: 400,
                                    layout: 'fit',
                                    modal: true,
                                    constrain: true,
                                    extraContainer: null,
                                    queryData: null,
                                    items: [
                                        {
                                            xtype: 'form',
                                            itemId: 'form',
                                            layout: 'vbox',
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
                                                console.log(data)
                                                me.items.items.forEach(item => {
                                                    const {name} = item;
                                                    item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                                                })
                                            },
                                            items: [
                                                {
                                                    xtype: 'combo',
                                                    itemId: 'type',
                                                    name: 'type',
                                                    fieldLabel: i18n.getKey('计重方式'),
                                                    margin: '5 25 5 25',
                                                    editable: false,
                                                    store: {
                                                        fields: [
                                                            {
                                                                name: 'key',
                                                                type: 'string'
                                                            },
                                                            {
                                                                name: 'value',
                                                                type: 'string'
                                                            },
                                                        ],
                                                        data: [
                                                            {
                                                                key: 'weight',
                                                                value: '称重'
                                                            },
                                                            {
                                                                key: 'dimension',
                                                                value: '体积重'
                                                            }
                                                        ]
                                                    },
                                                    displayField: 'value',
                                                    valueField: 'key',
                                                    allowBlank: false,
                                                    value: 'weight'
                                                },
                                                {
                                                    xtype: 'combo',
                                                    itemId: 'mode',
                                                    name: 'mode',
                                                    fieldLabel: i18n.getKey('计重结果'),
                                                    margin: '5 25 5 25',
                                                    editable: false,
                                                    store: {
                                                        fields: [
                                                            {
                                                                name: 'key',
                                                                type: 'string'
                                                            },
                                                            {
                                                                name: 'value',
                                                                type: 'string'
                                                            },
                                                        ],
                                                        data: [
                                                            {
                                                                key: 'single',
                                                                value: '单物品重量'
                                                            },
                                                            {
                                                                key: 'total',
                                                                value: '总重量'
                                                            }
                                                        ]
                                                    },
                                                    displayField: 'value',
                                                    valueField: 'key',
                                                    allowBlank: false,
                                                    value: 'total'
                                                },
                                            ]
                                        },
                                    ],
                                    bbar: {
                                        xtype: 'bottomtoolbar',
                                        saveBtnCfg: {
                                            handler: function (btn) {
                                                const
                                                    win = btn.ownerCt.ownerCt,
                                                    {queryData} = win,
                                                    form = win.getComponent('form'),
                                                    value = form.diyGetValue(),
                                                    result = Ext.Object.merge(queryData, value),
                                                    attributeId = attributeVersionId ? `/${attributeVersionId}` : '',
                                                    url = adminPath + 'api/newproductweightconfigs/' + result['_id'];

                                                controller.asyncEditQuery(url, result, true, function (require, success, response) {
                                                    if (success) {
                                                        var responseText = Ext.JSON.decode(response.responseText);
                                                        if (responseText.success) {
                                                            var data = responseText?.data;
                                                            if (data)
                                                                var {type, mode} = data;

                                                            currency.displayValue = {type, mode}
                                                            currency.diySetValue(currency.displayValue);
                                                            win.close();
                                                        }
                                                    }
                                                });
                                            }
                                        }
                                    },
                                    listeners: {
                                        afterrender: function (comp) {
                                            const form = comp.getComponent('form');

                                            comp.queryData = controller.getQuery(url)
                                            form.diySetValue(comp.queryData);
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
                                    controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                    {priceConfigId} = controller,
                                    url = adminPath + 'api/numberConfigByAttrWithPart/' + priceConfigId + '/runtime/refreshStatus',
                                    statusData = controller.getQuery(url),
                                    // statusData = {},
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
                                    statusInfo = statusGather[statusData?.status || 'FAILURE'];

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
                                    controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                    {priceConfigId} = controller,
                                    url = adminPath + 'api/numberConfigByAttrWithPart/' + priceConfigId + '/runtime?async=true',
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
                            priceConfigsData = controller.getWeightConfigsData(),
                            url = adminPath + `api/subcomponentproductweightconfigs/${priceConfigsData['_id']}/enable`,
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
                            setData = controller.getWeightConfigsData(),
                            priceConfigsId = setData['_id'],
                            params = {
                                productId,
                                materialPath
                            };

                        controller.createExecuteCondition(params, setData, function (value, win) {
                            const url = adminPath + `api/subcomponentproductweightconfigs/${priceConfigsId}/condition`;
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
        btnCreate: {
            text: '添加Part',
            margin: '0 0 0 350',
            width: 80,
        },
    },
    initComponent: function () {
        const me = this,
            controller = Ext.create('CGP.productpartweight.controller.Controller'),
            {productId, priceConfigId, materialPath, sourceBomId, targetBomId, attributeVersionId} = controller,
            attribute = controller.getSkuAttribute(productId)

        var filter = [
            {
                name: 'numberConfigByAttrWithPart._id',
                value: priceConfigId,
                type: 'number',
            }
        ];

        attributeVersionId && filter.push()

        me.store = Ext.create('CGP.productpartweight.store.PartStore', {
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
                    controller.deleteQuery(url,function (){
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
                        fieldLabel: i18n.getKey('numberConfigByAttrWithPart'),
                        name: 'numberConfigByAttrWithPart',
                        itemId: 'numberConfigByAttrWithPart',
                        hidden: true,
                        allowBlank: true,
                        diySetValue: function (data) {
                            const me = this;
                            me.numberConfigByAttrWithPart = data;
                        },
                        diyGetValue: function () {
                            const me = this;
                            return {
                                _id: priceConfigId,
                                clazz: "com.qpp.cgp.domain.pricing.newconfig.NumberConfigByAttrWithPart"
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
            }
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