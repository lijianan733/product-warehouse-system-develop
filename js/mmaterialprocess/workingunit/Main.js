/**
 * Created by shirley on 2021/06/22.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.workingunit.store.WorkingDevicesStore', 'CGP.mmaterialprocess.workingunit.store.WorkingUnitsStore'])
Ext.onReady(function () {
    // 用于下面的资源
    // 初始化资源
    var workingDevices = Ext.create('CGP.mmaterialprocess.workingunit.store.WorkingDevicesStore');
    var workingUnits = Ext.create('CGP.mmaterialprocess.workingunit.store.WorkingUnitsStore');
    // 创建一个GridPage控件
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('workingUnit'),
        block: 'mmaterialprocess/workingunit',
        // 编辑页面
        editPage: 'edit.html',
        gridCfg: {
            // store是指store.js
            store: workingUnits,
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle'
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    sortable: true,
                    itemId: 'id'
                },
                {
                    text: i18n.getKey('manPowerQty'),
                    dataIndex: 'manPowerQty',
                    itemId: 'manPowerQty',
                    sortable: true
                },
                {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    itemId: 'code',
                    sortable: true
                },
                {
                    text: i18n.getKey('rate'),
                    dataIndex: 'rate',
                    itemId: 'rate',
                    sortable: true,
                    renderer: function (v) {
                        return v.value + v.unit;
                    }
                },
                {
                    text: i18n.getKey('device'),
                    dataIndex: 'device',
                    itemId: 'device',
                    sortable: true,
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (v, mateData, record) {
                        if (v) {
                            mateData.tdAttr = 'data-qtip="查看机器"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>' + v.idReference + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            JSOpen({
                                                id: 'useabledevicespage',
                                                url: path + 'partials/mmaterialprocess/useabledevices/main.html?_id=' + v.idReference,
                                                title: i18n.getKey('useableDevices'),
                                                refresh: true
                                            });
                                        });
                                    }
                                }
                            };
                        }
                    }
                }
            ]
        },

        // 查询输入框
        filterCfg: {
            minHeight: 120,
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id'
                }, {
                    itemId: 'code',
                    name: 'code',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('code'),
                },
                {
                    name: 'device.idReference',
                    itemId: 'device',
                    xtype: 'gridcombo',
                    fieldLabel: i18n.getKey('device'),
                    valueField: '_id',
                    displayField: '_id',
                    haveReset: true,
                    store: workingDevices,
                    multiSelect: false,
                    isLike: false,
                    editable: false,
                    matchFieldWidth: false,
                    diyGetValue: function (data) {
                        var me = this;
                        var data = me.getArrayValue();
                        return data;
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
                }
            ]
        }
    });
})
