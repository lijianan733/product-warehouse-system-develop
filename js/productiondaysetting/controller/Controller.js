/**
 * @author xiu
 * @date 2022/10/12
 */
Ext.syncRequire([
    'CGP.productiondaysetting.view.AdditionTable',
])
Ext.define('CGP.productiondaysetting.controller.Controller', {
    /**
     * 产品日期配置请求
     * @param requestType 请求类型
     * @param data        请求体
     * @param id          请求id
     * @param param       查询参数
     */
    productionDayRequest: function (requestType, data, id, panel) {
        var requestData, newParam, newId;
        var url = adminPath + 'api/productiondayconfigs';
        switch (requestType) {
            case 'POST':
                break;
            case 'PUT':
                newId = '/' + id;
                url += newId;
                break;
        }
        JSAjaxRequestForAttributeVersion(url, requestType, false, data, null, function (require, success, response) {
            var response = Ext.JSON.decode(response.responseText);
            if (response.success) {
                console.log(requestData);
                requestData = response.data;
                panel.getComponent('_id').setValue(requestData._id);
            }
        })
        return requestData;
    },

    /**
     * 判断setting是否是Single表 返回boolean值
     * @param TableClazz   表格Clazz
     */
    isSingleTable: function (TableClazz) {
        var isSingleTable;
        var clazz = 'com.qpp.cgp.domain.product.day.';
        var Single = clazz + 'SingleQtyTableProductionDaySetting';
        var Additional = clazz + 'AdditionalQtyTableProductionDaySetting';
        if (TableClazz === Single) {
            isSingleTable = true;
        } else if (TableClazz === Additional) {
            isSingleTable = false;
        }
        return isSingleTable;
    },

    /**
     * 获取产品clazz
     * @param productType  产品类型  SKU or Configurable
     */
    getProductClazz: function (productType) {
        var productClazz;
        switch (productType) {
            case 'SKU':
                productClazz = 'com.qpp.cgp.domain.product.SkuProduct';
                break;
            case 'Configurable':
                productClazz = 'com.qpp.cgp.domain.product.ConfigurableProduct';
                break;
        }
        return productClazz;
    },

    /**
     * 创建附加表
     * @param renderTo 创建的渲染位置
     * @param count    记录创建additionTable的唯一值
     * @param data     set需要的数据
     * @param state    创建状态   auto or manmul
     */
    createAdditionTable: function (renderTo, count, data, state, productId, contextStore, contextData) {
        var title;
        switch (state) {
            case 'auto':
                title = "<font size='2' style= 'color:green;font-weight: bold'>" + i18n.getKey('additionTable') + "</font>";
                break;
            case 'manmul':
                title = "<font size='2' style= 'color:green;font-weight: bold'>" + i18n.getKey('additionTable') + "</font>";
                break;
        }
        var additionTableItem = Ext.create('CGP.productiondaysetting.view.AdditionTable', {
            count: count,
            productId: productId,
            contextStore: contextStore,
            contextData: contextData,
            title: title,
        });
        // 先渲染后赋值
        renderTo.add(additionTableItem);
        additionTableItem.diySetValue(data);
    },

    /**
     * 创建table的win弹窗
     * @param renderTo 产品类型
     * @param data     set需要的数据
     * @param state    状态  add or edit
     * @param rowIndex edit时数据的下标值
     * @param store    上层所用store
     */
    createTableWin: function (renderTo, data, state, rowIndex, store) {
        var me = renderTo;
        var lastRecord = me.store.getAt(me.store.getCount() - 1);
        var minQty = lastRecord?.get('to') || 0;
        minQty++;
        if (minQty >= 2147483647 && Ext.isEmpty(data)) {
            Ext.Msg.alert(i18n.getKey('prompt'), '已有配置的数量范围已经达到最大值,不允许继续添加');
            return
        } else {
            var tableWin = Ext.create('Ext.window.Window', {
                layout: 'fit',
                modal: true,
                constrain: true,
                title: i18n.getKey('add'),
                diySetValue: function (data) {
                    var me = this;
                    var items = me.items.items;
                    items.forEach(item => {
                        item.diySetValue(data);
                    })
                },
                items: [
                    {
                        xtype: 'form',
                        name: 'form',
                        itemId: 'form',
                        useStore: store,
                        defaults: {
                            labelAlign: 'left',
                            margin: '10 25 10 25',
                        },
                        diySetValue: function (data) {
                            var me = this;
                            var items = me.items.items;
                            items.forEach(item => {
                                var name = item.getName();
                                var itemData = data[name];
                                if (item.diySetValue) {
                                    switch (name) {
                                        case 'countScope':
                                            var countScope = {
                                                from: data['from'],
                                                to: data['to']
                                            }
                                            item.diySetValue(countScope);
                                            break;
                                        case 'dateScope':
                                            var dateScope = {
                                                minDay: data['minDay'],
                                                maxDay: data['maxDay']
                                            }
                                            item.diySetValue(dateScope);
                                            break;
                                        default:
                                            item.diySetValue(itemData);
                                            break;
                                    }
                                } else {
                                    item.setValue(itemData);
                                }
                            })
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                itemId: 'index',
                                name: 'index',
                                allowBlank: true,
                                hidden: true,
                                fieldLabel: i18n.getKey('index'),
                            },
                            {
                                xtype: 'uxfieldcontainer',
                                itemId: 'countScope',
                                name: 'countScope',
                                diySetValue: function (data) {
                                    var me = this;
                                    var items = me.items.items;
                                    items.forEach(item => {
                                        item.setValue(data[item.getName()]);
                                    })
                                },
                                fieldLabel: i18n.getKey('countScope'),
                                allowBlank: false,
                                layout: 'hbox',
                                defaults: {
                                    xtype: 'numberfield',
                                    margin: '0 5 0 0',
                                    minValue: 1,
                                    width: 160,
                                    maxValue: 2147483647,
                                    allowBlank: false,
                                },
                                items: [
                                    {
                                        name: 'from',
                                        itemId: 'from',
                                        // vtype: "countScope",
                                        emptyText: i18n.getKey('minValue'),
                                        listeners: {
                                            change: function (field, newValue, oldValue) {
                                                var parent = field.ownerCt;
                                                var to = parent.getComponent('to');
                                                to.setDisabled(!newValue);
                                                to.setMinValue(newValue + 1);
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'displayfield',
                                        value: ' ~ ',
                                        width: 10,
                                        renderer: function () {
                                            return ' ~ '
                                        }
                                    },
                                    {
                                        name: 'to',
                                        itemId: 'to',
                                        emptyText: i18n.getKey('maxValue'),
                                        disabled: true,
                                    }
                                ],
                            },
                            {
                                xtype: 'uxfieldcontainer',
                                itemId: 'dateScope',
                                name: 'dateScope',
                                fieldLabel: i18n.getKey('dateScope'),
                                allowBlank: false,
                                layout: 'hbox',
                                defaults: {
                                    xtype: 'numberfield',
                                    haveReset: true,
                                    allowBlank: false,
                                    margin: '0 5 0 0',
                                    minValue: 1,
                                    width: 160,
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    var items = me.items.items;
                                    items.forEach(item => {
                                        item.setValue(data[item.getName()]);
                                    })
                                },
                                items: [
                                    {
                                        name: 'minDay',
                                        itemId: 'minDay',
                                        emptyText: i18n.getKey('minDay'),
                                        listeners: {
                                            change: function (field, newValue, oldValue) {
                                                var parent = field.ownerCt;
                                                var maxDate = parent.getComponent('maxDay');
                                                maxDate.setDisabled(!newValue);
                                                maxDate.setMinValue(newValue + 1);
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'displayfield',
                                        value: '~',
                                        width: 10,
                                        renderer: function () {
                                            return '~'
                                        }
                                    },
                                    {
                                        name: 'maxDay',
                                        itemId: 'maxDay',
                                        disabled: true,
                                        emptyText: i18n.getKey('maxDay'),
                                    }
                                ]
                            }
                        ]
                    }
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            var form = win.getComponent('form');
                            var value = form.getValues();
                            var store = me.store;
                            if (form.isValid()) {
                                switch (state) {
                                    case'add':
                                        store.proxy.data.push(value);
                                        store.load();
                                        break;
                                    case 'edit':
                                        store.proxy.data[rowIndex] = value;
                                        store.load();
                                        break;
                                }
                                win.close();
                            }
                        }
                    }
                }
            })
            // 先渲染后赋值
            tableWin.show();
            if (data) {
                tableWin.diySetValue(data);
            } else {
                tableWin.diySetValue({
                    from: minQty
                });
            }
        }
    },
    /**
     *
     * @param data
     */
    buildExpression: function (data) {
        var conditionV2 = Ext.create('CGP.common.conditionv2.controller.MainController', {
            contextStore: Ext.data.StoreManager.get('contextStore')
        });
        if (data.conditionDto) {
            data.condition = conditionV2.builderController(data.conditionDto).generate();
        }
        if (data.setting.clazz == 'com.qpp.cgp.domain.product.day.SingleQtyTableProductionDaySetting') {

        } else if (data.setting.clazz == 'com.qpp.cgp.domain.product.day.AdditionalQtyTableProductionDaySetting') {
            var additionTable = data.setting.additionTable;
            additionTable.map(function (item) {
                if (item.conditionDto) {
                    item.condition = conditionV2.builderController(item.conditionDto).generate();
                }
            });
        }
        return data;
    }
}, function () {
    Ext.apply(Ext.form.field.VTypes, {
        countScope: function (value, field) {
            var form = field.ownerCt.ownerCt;
            var store = form.useStore;
            var data = store.proxy.data;
            var isValid = true;
            if (data.length > 0) {
                data.forEach(item => {
                    var to = item['to'];
                    var from = item['from'];
                    console.log(!(value >= from && value <= to));
                    isValid = !(value >= from && value <= to);
                })
            }
            return isValid;
        },
        countScopeText: "请输入有效的数量范围",  //报错文本
        countScopeMask: /[\d]/i, //只允许输入数字 //按键过滤
    });
})