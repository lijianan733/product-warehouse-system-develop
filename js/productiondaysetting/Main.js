Ext.Loader.syncRequire([
    'CGP.productiondaysetting.controller.Controller',
    'CGP.productiondaysetting.store.ProductionDaySettingStore',
    'CGP.common.conditionv2.view.ConditionFieldContainer',
    'CGP.productiondaysetting.view.Table'
])
Ext.onReady(function () {
    var productId = JSGetQueryString('productId');
    var productType = JSGetQueryString('productType');
    var store = Ext.create('CGP.productiondaysetting.store.ProductionDaySettingStore');
    var contextData = JSBuildProductContentData(productId, 'args.context');
    var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contextStore',
        data: contextData
    });
    Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('productionDaySetting'),
        block: 'productiondaysetting',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                handler: function (grid, rowIndex, colIndex) {
                    var block = 'productiondaysetting';
                    var editPage = 'edit.html';
                    var editSuffix = '_edit';
                    JSOpen({
                        id: block + editSuffix,
                        url: path + "partials/" + block + "/" + editPage + '?' + 'productId=' + productId + '&productType=' + productType,
                        title: i18n.getKey('create') + '_' + i18n.getKey('productionDaySetting'),
                        refresh: true
                    });
                }
            }
        },
        filterCfg: {
            hidden: true,
            height: 120,
            items: [
                {
                    xtype: 'numberfield',
                    name: 'productId.id',
                    fieldLabel: i18n.getKey('productId'),
                    value: productId
                }
            ]
        },
        gridCfg: {
            store: store,
            editActionHandler: function (grid, rowIndex, colIndex, view, event, record, dom) {
                var me = this.ownerCt.ownerCt;
                var m = me.getStore().getAt(rowIndex);
                var id = m.get(m.idProperty);
                var editSuffix = '_edit';
                var editPage = 'edit.html';
                var block = 'productiondaysetting';
                var settingType = record.get('settingType');
                JSOpen({
                    id: block + editSuffix,
                    url: path + "partials/" + block + "/" + editPage + '?' + 'productId=' + productId
                        + '&productType=' + productType + '&settingType=' + settingType + '&id=' + id,
                    title: i18n.getKey('edit') + '_' + i18n.getKey('productionDaySetting') + '(' + id + ')',
                    refresh: true
                });
            },
            columns: [
                {
                    dataIndex: '_id',
                    width: 120,
                    text: i18n.getKey('id'),
                },
                {
                    dataIndex: 'description',
                    width: 150,
                    text: i18n.getKey('description'),
                },
                {
                    dataIndex: 'settingType',
                    width: 200,
                    hidden: true,
                    text: i18n.getKey('settingType'),
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'conditionDto',
                    width: 250,
                    text: i18n.getKey('condition'),
                    getDisplayName: function (value, metadata, record) {
                        if (value) {
                            return '<a href="#">查看</a>';
                        } else {
                            return '无条件执行';
                        }
                    },
                    clickHandler: function (value, metadata, record) {
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            value: value,
                            title: i18n.getKey('查看条件'),
                            layout: 'fit',
                            items: [{
                                xtype: 'condition_field_container',
                                name: 'conditionfieldcontainer',
                                itemId: 'conditionFieldContainer',
                                margin: '0 5 5 5',
                                width: 800,
                                checkOnly: true,
                                productId: JSGetQueryString('productId'),
                                contextStore: contextStore,
                                contextData: contextData,
                                contentTemplate: {},
                            }],
                            listeners: {
                                afterrender: function () {
                                    var win = this;
                                    var me = this;
                                    if (win.value) {
                                        var conditionFieldContainer = win.getComponent('conditionFieldContainer');
                                        conditionFieldContainer.setValue(win.value);
                                    }
                                }
                            }
                        });
                        win.show();
                    }
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'setting',
                    flex: 1,
                    text: i18n.getKey('主生产时间规则'),
                    getDisplayName: function (value, metadata, record) {
                        if (value) {
                            return '<a href="#">查看</a>';
                        }
                    },
                    clickHandler: function (value, metadata, record) {
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            value: value,
                            title: i18n.getKey('主生产时间规则'),
                            layout: 'fit',
                            items: [{
                                xtype: 'table',
                                name: 'mainTable',
                                itemId: 'mainTable',
                                width: 500,
                                allowBlank: false,
                                readOnly: true,
                                tableId: 'mainTable',
                                isValid: function () {
                                    var me = this;
                                    return me.isValid();
                                },
                                getName: function () {
                                    return this.name;
                                },
                                diyGetValue: function () {
                                    var me = this;
                                    var result = [];
                                    var items = me;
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
                                    var mainTable = me;
                                    var store = mainTable.getStore();
                                    store.proxy.data = data;
                                    store.load();
                                },
                                store: Ext.create('CGP.productiondaysetting.store.QtyTableProductionDayStore', {
                                    proxy: {
                                        type: 'pagingmemory'
                                    },
                                    data: []
                                })
                            }],
                            listeners: {
                                afterrender: function () {
                                    var win = this;
                                    if (win.value) {
                                        var settingData = win.value;
                                        var mainTable = win.getComponent('mainTable');
                                        mainTable.diySetValue(settingData.table || settingData.mainTable);
                                    }
                                }
                            }
                        });
                        win.show();
                    }
                },
            ]
        }
    })
})