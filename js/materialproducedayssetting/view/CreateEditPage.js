/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.define('CGP.materialproducedayssetting.view.CreateEditPage', {
    extend: 'Ext.ux.ui.EditPage',
    alias: 'widget.createEditPage',
    block: 'materialproducedayssetting',
    gridPage: 'main.html',

    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.materialproducedayssetting.controller.Controller'),
            defaults = Ext.create('CGP.materialproducedayssetting.defaults.MaterialProduceDaysSettingDefaults'),
            {config, test} = defaults,
            {id, materialId, materialClazz} = config,
            isEdit = !!id,
            excludeIds = controller.getUsedManufactureCenterIds(materialId, id),
            filterArr = [
                {
                    name: 'excludeIds',
                    type: 'number',
                    value: `[${excludeIds}]`
                }
            ],
            manufactureCenterStore = Ext.create('CGP.manufactureproductionconfig.store.ManufactureproductionconfigStore', {
                params: {
                    filter: Ext.JSON.encode(filterArr)
                }
            });

        me.config = {
            block: me.block,
            tbarCfg: {
                hiddenButtons: ['create', 'clear', 'delete', 'config', 'help', 'copy', 'reset'],
                btnSave: {
                    handler: function (btn) {
                        var form = btn.ownerCt.ownerCt,
                            prefixUrl = adminPath + `api/materialProduceSetting`,
                            url = isEdit ? `${prefixUrl}/${id}` : prefixUrl,
                            result = form.diyGetValue();

                        if (form.isValid()) {
                            JSAsyncEditQuery(url, result, isEdit, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        var queryData = responseText?.data?.content || responseText?.data,
                                            createId = queryData?._id;

                                        if (createId && !id) {
                                            setTimeout(() => {
                                                JSOpen({
                                                    id: 'materialproducedayssetting_edit',
                                                    url: path + `partials/materialproducedayssetting/edit.html?_id=${createId}&materialId=${materialId}&materialClazz=${materialClazz}`,
                                                    title: i18n.getKey(`编辑_物料生产天数配置 (${createId})`),
                                                    refresh: true
                                                })
                                            }, 2000)
                                        }
                                    }
                                }
                            }, false);
                        }
                    }
                },
                btnGrid: {
                    handler: function () {
                        var url = path + 'partials/' + me.block + '/' + me.gridPage;

                        JSOpen({
                            id: 'materialproducedayssetting',
                            url: url +
                                '?materialId=' + materialId +
                                '&materialClazz=' + materialClazz,
                            title: i18n.getKey(`物料生产天数管理 (${materialId})`),
                            refresh: true
                        })
                    }
                }
            },
            formCfg: {
                model: 'CGP.materialproducedayssetting.model.MaterialProduceDaysSettingModel',
                remoteCfg: false,
                layout: 'vbox',
                fieldDefaults: {
                    labelWidth: 130,
                },
                diyGetValue: function () {
                    var me = this,
                        items = me.items.items,
                        result = {};
                    items.forEach(item => {
                        var {itemId, disabled} = item;
                        if (!disabled) {
                            result[itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue()
                        }
                    });
                    return result;
                },
                diySetValue: function (data) {
                    var me = this,
                        items = me.items.items;

                    console.log(data);
                    data && items.forEach(item => {
                        var name = item['itemId'];
                        item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                    });
                },
                items: [
                    {
                        xtype: 'textfield',
                        name: 'id',
                        itemId: 'id',
                        hidden: true,
                        disabled: !isEdit,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'clazz',
                        itemId: 'clazz',
                        hidden: true,
                        fieldLabel: i18n.getKey('clazz'),
                        value: 'com.qpp.cgp.domain.produce.MaterialProduceDaysSetting'
                    },
                    {
                        xtype: 'textarea',
                        name: 'description',
                        itemId: 'description',
                        height: 50,
                        hidden: false,
                        fieldLabel: i18n.getKey('描述'),
                    },
                    {
                        xtype: 'booleancombo',
                        name: 'isChildSetting',
                        itemId: 'isChildSetting',
                        hidden: true,
                        disabled: !isEdit,
                        fieldLabel: i18n.getKey('是否为子配置'),
                    },
                    {
                        xtype: 'textarea',
                        name: 'material',
                        itemId: 'material',
                        height: 50,
                        hidden: true,
                        fieldLabel: i18n.getKey('物料'),
                        diyGetValue: function () {
                            return {
                                "_id": materialId,
                                "clazz": materialClazz,
                            }
                        }
                    },
                    {
                        xtype: 'gridcombo',
                        name: 'manufactureCenter',
                        itemId: 'manufactureCenter',
                        editable: false,
                        allowBlank: false,
                        multiSelect: false,
                        matchFieldWidth: false,
                        fieldLabel: i18n.getKey('生产基地'),
                        displayField: 'name',
                        valueField: '_id',
                        width: 400,
                        tipInfo: '每个生产基地仅可使用一次!',
                        store: manufactureCenterStore,
                        diyGetValue: function () {
                            const me = this,
                                getValue = me.getArrayValue(),
                                {_id, code} = getValue,
                                result = {
                                    "_id": _id,
                                    "code": code,
                                    "clazz": "com.qpp.cgp.domain.manufacture.ProductLocation",
                                }

                            return result
                        },
                        diySetValue: function (data) {
                            console.log(data);
                            if (data) {
                                const me = this;
                                me.setInitialKeyValues('_id', [data['_id']]);
                            }
                        },
                        filterCfg: {
                            hidden: true
                        },
                        gridCfg: {
                            store: manufactureCenterStore,
                            width: 800,
                            height: 350,
                            autoScroll: true,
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
                                    dataIndex: '_id',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('name'),
                                    width: 200,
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
                                    flex: 1,
                                    dataIndex: 'countryCode',
                                    sortable: true
                                },
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: manufactureCenterStore,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                emptyMsg: i18n.getKey('noData')
                            })
                        },
                    },
                    {
                        xtype: 'gridfieldwithcrudv2',
                        hideLabel: true,
                        allowBlank: false,
                        isValidForItems: true,
                        itemId: 'table',
                        name: 'table',
                        width: 800,
                        tipInfo: '规则1: 强制校验连续区间,非连续区间保存时将报错!<br>规则2: 区间将以+∞结尾,若未配置将会自动补全!',
                        fieldLabel: i18n.getKey('生产天数区间表'),
                        winConfig: {
                            hidden: true,
                            formConfig: {
                                width: 500,
                                defaults: {
                                    width: 450
                                },
                                items: [
                                    {
                                        xtype: 'textfield',
                                        name: '_id',
                                        itemId: '_id',
                                        allowBlank: false,
                                        fieldLabel: i18n.getKey('id')
                                    },
                                ]
                            },
                        },
                        diyGetValue: function () {
                            const me = this,
                                store = me.gridConfig.store;
                            !store.proxy.data && (store.proxy.data = [])
                            var data = store.proxy.data;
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
                        diySetValue: function (data) {
                            if (data) {
                                const me = this,
                                    store = me.gridConfig.store,
                                    newData = data.map(item => {
                                        item['id'] = JSGetUUID();
                                        return item;
                                    })

                                store.proxy.data = newData || [];
                                store.load();
                            }
                        },
                        gridConfig: {
                            tbar: {
                                hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
                                btnCreate: {
                                    handler: function (btn) {
                                        var grid = btn.ownerCt.ownerCt,
                                            store = grid.store;

                                        controller.createProduceBufferDaysSettingFormWindow(null, store, function (data) {
                                            store.proxy.data.push(data);
                                            store.load();
                                        });
                                    }
                                }
                            },
                            store: Ext.create('CGP.materialproducedayssetting.store.ProduceBufferDaysSettingStore'),
                            editHandler: function (view, rowIndex, colIndex, icon, event, record) {
                                var grid = view.ownerCt,
                                    store = grid.store;

                                controller.createProduceBufferDaysSettingFormWindow(record.data, store, function (data) {
                                    var dataId = data['id'];

                                    store.proxy.data.forEach((item, index) => {
                                        if (item['id'] === dataId) {
                                            store.proxy.data[index] = data;
                                        }
                                    })

                                    store.load();
                                });
                            },
                            columns: [
                                {
                                    text: i18n.getKey('订单项购买总数量区间'),
                                    flex: 1,
                                    dataIndex: 'qtySpace',
                                    sortable: false
                                },
                                {
                                    text: i18n.getKey('生产天数区间'),
                                    flex: 1,
                                    dataIndex: 'daySpace',
                                    sortable: false
                                },
                            ],
                        },
                    }
                ],
                listeners: {
                    afterrender: function (form) {
                        if (id) {
                            var url = adminPath + `api/materialProduceSetting/${id}`,
                                data = JSGetQuery(url);

                            form.diySetValue(data);
                        }
                    }
                }
            },
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})