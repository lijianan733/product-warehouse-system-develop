/**
 * @author xiu
 * @date 2022/10/12
 */
Ext.syncRequire([
    'CGP.productiondaysetting.view.Table',
    'CGP.productiondaysetting.view.AdditionTable',
    'CGP.productiondaysetting.controller.Controller',
    'CGP.productiondaysetting.model.ProductionDaySettingMode',
    'CGP.common.conditionv2.view.ConditionFieldContainer',
    'CGP.productiondaysetting.store.QtyTableProductionDayStore'
])
Ext.onReady(function () {
    var newCount = 0;
    var product = {};
    var id = JSGetQueryString('id');
    var productId = JSGetQueryString('productId');
    var productType = JSGetQueryString('productType');
    var controller = Ext.create('CGP.productiondaysetting.controller.Controller');
    var productClazz = controller.getProductClazz(productType);
    product['id'] = productId;
    product['clazz'] = productClazz;
    var contextData = JSBuildProductContentData(productId, 'args.context');
    var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contextStore',
        data: contextData
    });
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
    })
    var panel = Ext.create('Ext.form.Panel', {
        itemId: 'productionDaySetting',
        layout: 'vbox',
        autoScroll: true,
        controller: controller,
        productId: productId,
        contextData: contextData,
        contextStore: contextStore,
        defaults: {
            margin: '10 0 0 50'
        },
        isValid: function () {
            var me = this;
            var isValid = true;
            var items = me.items.items;
            items.forEach(item => {
                if (item.isValid) {
                    if (!item.isValid()) {
                        isValid = false;
                    }
                }
            });
            return isValid;
        },
        diySetValue: function (data) {
            var panelItems = panel.items.items;
            if (data) {
                // 通过遍历组件的方式分发对应数据
                panelItems.forEach(item => {
                    var name = item.getName();
                    var settingData = data['setting'];
                    if (item.itemId == 'table') {
                        item.diySetValue(settingData.table || settingData.mainTable);
                    } else if (item.itemId == 'additionTable') {
                        item.diySetValue(settingData.additionTable || []);
                    } else {
                        if (item.diySetValue) {
                            item.diySetValue(data[name]);
                        } else if (item.setValue) {
                            item.setValue(data[name]);
                        }
                    }
                })
            }
        },
        diyGetValue: function () {
            var me = this;
            var items = me.items.items;
            var value = {};
            items.forEach(item => {
                // 获取所有组件value
                if (item.diyGetValue) {
                    value[item.getName()] = item.diyGetValue();
                } else if (item.getValue) {
                    value[item.getName()] = item.getValue();
                }
            });
            //有附加表
            if (value.additionTable && value.additionTable.length > 0) {
                value.setting = {
                    clazz: 'com.qpp.cgp.domain.product.day.AdditionalQtyTableProductionDaySetting',
                    mainTable: value.table,
                    additionTable: value.additionTable
                };
                delete value.additionTable;
            } else {
                value.setting = {
                    clazz: 'com.qpp.cgp.domain.product.day.SingleQtyTableProductionDaySetting',
                    table: value.table
                };
            }
            delete value.table;
            return value;
        },
        tbar: [
            {
                xtype: 'button',
                name: 'btnSave',
                itemId: 'btnSave',
                iconCls: 'icon_save',
                text: i18n.getKey('save'),
                handler: function (btn) {
                    var panel = btn.ownerCt.ownerCt;
                    if (panel.isValid()) {
                        var data = panel.diyGetValue();
                        data = panel.controller.buildExpression(data);
                        // 通过id是否存在 判断是PUT还是POST 存在id即是edit
                        if (data._id) {
                            panel.controller.productionDayRequest('PUT', data, data._id, panel);
                        } else {
                            panel.controller.productionDayRequest('POST', data, null, panel);
                        }
                    }
                }
            },
            {
                xtype: 'button',
                name: 'btnGrid',
                itemId: 'btnGrid',
                iconCls: 'icon_grid',
                text: i18n.getKey('grid'),
                handler: function (btn) {
                    JSOpen({
                        id: 'productionDaySetting',
                        url: path + 'partials/' + 'productiondaysetting' + '/' + 'main.html' +
                            '?' + 'productId=' + productId + '&productType=' + productType,
                    });
                }
            }
        ],
        items: [
            {
                xtype: 'hiddenfield',
                name: '_id',
                itemId: '_id',
                value: id
            },
            {
                xtype: 'textfield',
                itemId: 'product',
                name: 'product',
                hidden: true,
                fieldLabel: i18n.getKey('product'),
                diyGetValue: function () {
                    return product;
                }
            },
            {
                xtype: 'textfield',
                itemId: 'clazz',
                name: 'clazz',
                hidden: true,
                value: 'com.qpp.cgp.domain.product.day.ProductionDayConfig',
                fieldLabel: i18n.getKey('clazz'),
            },
            {
                xtype: 'textarea',
                itemId: 'description',
                name: 'description',
                allowBlank: false,
                labelWidth: 75,
                width: 450,
                fieldLabel: i18n.getKey('description'),
            },
            {
                xtype: 'uxfieldset',
                itemId: 'conditionDto',
                name: 'conditionDto',
                width: 1000,
                layout: 'fit',
                title: "<font size='2' style= 'color:green;font-weight: bold'>" + i18n.getKey('condition') + "</font>",
                style: {
                    padding: '10 25 10 25',
                    borderRadius: '8px',
                },
                isValid: function () {
                    var me = this;
                    var conditionfieldcontainer = me.getComponent('conditionfieldcontainer');
                    return conditionfieldcontainer.isValid();
                },
                diyGetValue: function () {
                    var me = this;
                    var conditionfieldcontainer = me.getComponent('conditionfieldcontainer');
                    var conditionData = conditionfieldcontainer.getValue();
                    return conditionData;
                },
                diySetValue: function (data) {
                    var me = this;
                    if (data) {
                        var conditionfieldcontainer = me.getComponent('conditionfieldcontainer');
                        conditionfieldcontainer.setValue(data);
                    }
                },
                items: [
                    {
                        xtype: 'condition_field_container',
                        name: 'conditionfieldcontainer',
                        itemId: 'conditionfieldcontainer',
                        margin: '0 5 5 5',
                        productId: productId,
                        contextStore: contextStore,
                        contextData: contextData,
                        contentTemplate: {},
                    }
                ]
            },
            {
                xtype: 'toolbar',
                color: 'black',
                width: '100%',
                margin: '10 0 0 0',
                border: '0 0 1 0',
                bodyStyle: 'border-color:white;',
                getName: function () {
                },
                items: [
                    "<font size='2' style= ' color:green;font-weight: bold'>" + i18n.getKey('主生产时间规则') + "</font>",
                ]
            },
            {
                xtype: 'container',
                width: 1000,
                name: 'table',
                itemId: 'table',
                autoScroll: true,
                layout: 'fit',
                isValid: function () {
                    var me = this;
                    return me.getComponent('mainTable').isValid();
                },
                getName: function () {
                    return this.name;
                },
                diyGetValue: function () {
                    var me = this;
                    var result = [];
                    var items = me.items.items;
                    items.forEach(item => {
                        if (item.diyGetValue) {
                            result = item.diyGetValue();
                        } else {
                            result = item.getValue();
                        }
                    })
                    return result;
                },
                diySetValue: function (data) {
                    var me = this;
                    var mainTable = me.getComponent('mainTable');
                    var store = mainTable.getStore();
                    store.proxy.data = data;
                    store.load();
                },
                items: [
                    {
                        xtype: 'table',
                        name: 'mainTable',
                        itemId: 'mainTable',
                        width: '100%',
                        allowBlank: false,
                        tableId: 'mainTable',
                        title: i18n.getKey(''),
                        store: Ext.create('CGP.productiondaysetting.store.QtyTableProductionDayStore', {
                            proxy: {
                                type: 'pagingmemory'
                            },
                            data: []
                        })
                    }
                ]
            },
            {
                xtype: 'toolbar',
                color: 'black',
                width: '100%',
                margin: '10 0 0 0',
                border: '0 0 1 0',
                bodyStyle: 'border-color:white;',
                itemId: 'relationGroupToolBar',
                getName: function () {
                },
                items: [
                    "<font size='2' style= ' color:green;font-weight: bold'>" + i18n.getKey('额外生产时间规则') + "</font>",
                    {
                        xtype: 'button',
                        itemId: 'button',
                        iconCls: 'icon_add',
                        text: "<font style= 'font-weight: bold'>" + i18n.getKey('add') + i18n.getKey('additionTable') + "</font>",
                        handler: function (btn) {
                            var panel = btn.ownerCt.ownerCt;
                            var contextStore = panel.contextStore;
                            var contextData = panel.contextData;
                            var productId = panel.productId;
                            var additionTable = panel.getComponent('additionTable');
                            panel.controller.createAdditionTable(additionTable, ++newCount, null, 'manmul', productId, contextStore, contextData);
                        }
                    }
                ]
            },
            {
                xtype: 'fieldset',
                name: 'additionTable',
                itemId: 'additionTable',
                border: 0,
                autoScroll: true,
                reset: function () {
                    var me = this;
                    me.removeAll();
                },
                getName: function () {
                    var me = this;
                    return me.name;
                },
                isValid: function () {
                    var me = this;
                    var isValid = true;
                    var items = me.items.items;
                    items.forEach(item => {
                        if (item) {
                            if (!item.isValid()) {
                                isValid = false;
                            }
                        }
                    })
                    return isValid;
                },
                diyGetValue: function () {
                    var me = this;
                    var result = [];
                    var items = me.items.items;
                    items.forEach(item => {
                        if (item.diyGetValue) {
                            result.push(item.diyGetValue());
                        } else {
                            result.push(item.getValue());
                        }
                    })
                    return result;
                },
                diySetValue: function (data) {
                    var me = this;
                    var panel = me.ownerCt;
                    var contextStore = me.ownerCt.contextStore;
                    var contextData = me.ownerCt.contextData;
                    var productId = me.ownerCt.productId;
                    if (data.length > 0) {
                        data.forEach(item => {
                            panel.controller.createAdditionTable(me, ++newCount, item, 'auto', productId, contextStore, contextData);
                        })
                    }
                }
            },
        ],
        listeners: {
            afterrender: function () {
                var me = this;
                if (id) {
                    JSSetLoading(true);
                    CGP.productiondaysetting.model.ProductionDaySettingMode.load(id, {
                        success: function (record, operation) {
                            var data = record.getData();
                            me.diySetValue(data);
                            JSSetLoading(false);
                        },
                        failure: function () {

                        },
                        callBack: function () {
                            JSSetLoading(false);
                        }
                    })

                }
            }
        }
    })
    page.add(panel)
})

