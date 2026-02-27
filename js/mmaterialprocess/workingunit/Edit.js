/**
 * Created by shirley on 2021/06/24.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.workingunit.store.WorkingDevicesStore', 'CGP.mmaterialprocess.workingunit.store.WorkingUnitsStore']);
Ext.onReady(function () {
    var workingDevices = Ext.create('CGP.mmaterialprocess.workingunit.store.WorkingDevicesStore');
    var page = Ext.widget(
        {
            block: 'mmaterialprocess/workingunit',
            xtype: 'uxeditpage',
            gridPage: 'main.html',
            formCfg: {
                model: 'CGP.mmaterialprocess.workingunit.model.WorkingUnitsModel',
                remoteCfg: false,
                columnCount: 1,
                useForEach: true,
                fieldDefaults: {
                    padding: '0 0 5 0'
                },
                items: [
                    {
                        name: 'code',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('code'),
                        itemId: 'code',
                        allowBlank: false,
                    },
                    {
                        name: 'device',
                        itemId: 'device',
                        xtype: 'gridcombo',
                        fieldLabel: i18n.getKey('device'),
                        valueField: '_id',
                        displayField: 'idCode',
                        store: workingDevices,
                        multiSelect: false,
                        isLike: false,
                        editable: false,
                        matchFieldWidth: false,
                        haveReset: true,
                        tipInfo: '不填该项表示纯手工生产',
                        diySetValue: function (data) {
                            var me = this;
                            if (data) {
                                var id = data.idReference;
                                me.setInitialValue([id]);
                            }
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getArrayValue();
                            if(data){
                                var deviceData = {
                                    'idReference': data._id,
                                    'clazz': 'com.qpp.qris.eds.domain.device.Device'
                                }
                                return deviceData;
                            }
                           return null;
                        },
                        filterCfg: {
                            layout: {
                                type: 'column'
                            },
                            defaults: {
                                width: 170,
                                isLike: false,
                                padding: 2
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('id'),
                                    name: '_id',
                                    isLike: false,
                                    itemId: '_id',
                                    labelWidth: 40,
                                    hideTrigger: true
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('code'),
                                    name: 'code',
                                    itemId: 'code',
                                    labelWidth: 40
                                }
                            ]
                        },
                        gridCfg: {
                            height: 300,
                            width: 400,
                            viewConfig: {
                                enableTextSelection: true
                            },
                            autoScroll: true,
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    width: 50
                                },
                                {
                                    text: i18n.getKey('id'),
                                    width: 80,
                                    dataIndex: '_id',
                                    renderer: function (value, metaData) {
                                        metaData.tdAttr = 'data-qtip="' + "<div>" + value + "</div>" + '"';
                                        return value;
                                    }
                                },
                                {
                                    text: i18n.getKey('code'),
                                    flex: 1,
                                    dataIndex: 'code',
                                    renderer: function (value, metaData, record, rowIndex) {
                                        metaData.tdAttr = 'data-qtip="' + "<div>" + value + "</div>" + '"';
                                        return value;
                                    }
                                }
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: workingDevices,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                emptyMsg: i18n.getKey('noData')
                            })
                        }
                    },
                    {
                        name: 'manPowerQty',
                        xtype: 'numberfield',
                        fieldLabel: i18n.getKey('manPowerQty'),
                        itemId: 'manPowerQty',
                        allowBlank: false,
                        minValue: 0
                    },
                    {
                        name: 'rate',
                        xtype: 'uxfieldcontainer',
                        fieldLabel: i18n.getKey('rate'),
                        allowBlank: false,
                        itemId: 'rate',
                        layout: 'hbox',
                        defaults: {
                            margin: '0 10 0 0',
                        },
                        items: [
                            {
                                name: 'value',
                                xtype: 'numberfield',
                                itemId: 'value',
                                allowBlank: false,
                                flex: 1,
                                minValue: 0,
                            },
                            {
                                name: 'unit',
                                xtype: 'combo',
                                flex: 1,
                                itemId: 'unit',
                                editable: true,
                                valueField: 'unit',
                                displayField: 'unit',
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'unit'
                                    ],
                                    data: [
                                        {
                                            unit: '石/小时'
                                        },
                                        {
                                            unit: '张/小时'
                                        },
                                        {
                                            unit: 'PCS'
                                        }
                                    ]
                                })
                            }
                        ]
                    }
                ]
            }
        });
})
