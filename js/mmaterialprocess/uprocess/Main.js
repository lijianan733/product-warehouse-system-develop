/**
 * Created by nan on 2019/4/23.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.umu.store.UMUStore'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.uprocess.controller.Controller');
    var UMUStore = Ext.create('CGP.mmaterialprocess.umu.store.UMUStore');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('uprocess'),
        block: 'mmaterialprocess/uprocess',
        editPage: 'edit.html',
        tbarCfg: {
            disabledButtons: ['create', 'delete'],
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: "UMU_edit",
                        url: path + 'partials/mmaterialprocess/uprocess/edit.html',
                        title: i18n.getKey('create') + i18n.getKey('uprocess'),
                        refresh: true
                    });
                }
            }
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.uprocess.store.UProcessStore', {}),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            editActionConfig: {
                iconCls: 'icon_query',
                tooltip: i18n.getKey('check'),
            },
            editAction: true,//是否启用edit的按钮
            deleteAction: false,//是否启用delete的按钮
            editActionHandler: function (grid, rowIndex, colIndex, a, b, record) {//编辑按钮的映射
                JSOpen({
                    id: "uprocess_edit",
                    url: path + 'partials/mmaterialprocess/uprocess/edit.html?id=' + record.get('_id'),
                    title: i18n.getKey('check') + i18n.getKey('uprocess') + '(' + record.get('_id') + ')',
                    refresh: true
                });
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id'
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    itemId: 'description',
                    width: 200
                },
                {
                    text: i18n.getKey('工序参数'),
                    dataIndex: 'args',
                    itemId: 'args',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value) {
                            metadata.tdAttr = 'data-qtip="查看工序参数"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看工序参数</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var win = Ext.create('Ext.ux.window.ShowJsonDataWindow', {
                                                rawData: value,
                                                title: i18n.getKey('查看工序参数'),
                                                modal: true,
                                                showValue: true,//默认只显示key
                                                editable: false,//字段是否可以编辑,
                                                keyColumnConfig: {
                                                    editable: false,
                                                    text: 'key'
                                                }
                                            });
                                            win.show();
                                        })
                                    }
                                }
                            }
                        }
                    }
                },
                {
                    itemId: 'rawProcess',
                    header: '<div style=" text-align: center; vertical-align: middle;">' + i18n.getKey('源工序') + '</div>',
                    align: 'center',
                    columns: [
                        {
                            text: "工艺",
                            width: 300,
                            xtype: 'componentcolumn',
                            dataIndex: "rawProcess",
                            renderer: function (value, mateData, record) {
                                if (value && value.tech) {
                                    if (value) {
                                        mateData.tdAttr = 'data-qtip="查看工艺"';
                                        return {
                                            xtype: 'displayfield',
                                            value: value.tech.name + '<a href="#")>' + '(' + value.tech._id + ')' + '</a>',
                                            listeners: {
                                                render: function (display) {
                                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                    ela.on("click", function () {
                                                        JSOpen({
                                                            id: 'technologypage',
                                                            url: path + "partials/mmaterialprocess/technology/main.html?_id=" + value.tech._id,
                                                            title: i18n.getKey('technology'),
                                                            refresh: true
                                                        });
                                                    })
                                                }
                                            }
                                        }
                                    }
                                }

                                if (value && value.tech) {
                                    return value.tech.name + '(' + value.tech._id + ')';
                                }
                            }
                        },
                        {
                            text: "工序产物(MMU)",
                            width: 300,
                            dataIndex: "rawProcess",
                            xtype: 'componentcolumn',
                            renderer: function (value, mateData, record) {
                                if (value && value.io) {
                                    if (value) {
                                        mateData.tdAttr = 'data-qtip="查看工序产物"';
                                        return {
                                            xtype: 'displayfield',
                                            value: value.io.name + '<a href="#")>' + '(' + value.io._id + ')' + '</a>',
                                            listeners: {
                                                render: function (display) {
                                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                    ela.on("click", function () {
                                                        var id = value.io._id;
                                                        var MMDetial = controller.getMMDetail(id);
                                                        if (MMDetial.state == 'Effective') {
                                                            JSOpen({
                                                                id: 'mbom_material' + '_edit' + JSGetUUID(),
                                                                url: path + "partials/mmaterialprocess/mbom/editreadonly.html?materialId=" + id + '&isOnly=true',
                                                                title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                                                refresh: true
                                                            })
                                                        } else {
                                                            JSOpen({
                                                                id: 'mbom_material' + '_edit' + JSGetUUID(),
                                                                url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + value.io._id + '&isOnly=true',
                                                                title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                                                refresh: true
                                                            })
                                                        }
                                                    })
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    ],
                },
                {
                    text: i18n.getKey('optionalResources'),
                    dataIndex: 'optionalResources',
                    itemId: 'optionalResources',
                    width: 200,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value) {
                            metadata.tdAttr = 'data-qtip="查看optionalResources"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看optionalResources</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var win = Ext.create('Ext.window.Window', {
                                                title: i18n.getKey('optionalResources'),
                                                modal: true,
                                                constrain: true,
                                                items: [
                                                    {
                                                        xtype: 'grid',
                                                        autoScroll: true,
                                                        width: 500,
                                                        height: 200,
                                                        store: Ext.create('Ext.data.Store', {
                                                            autoSync: true,
                                                            fields: [
                                                                {name: 'device', type: 'object'},
                                                                {name: 'efficiency', type: 'string'},
                                                                {name: 'leadTime', type: 'number'},
                                                                {name: 'postTime', type: 'number'}

                                                            ],
                                                            data: value
                                                        }),
                                                        columns: [
                                                            {
                                                                xtype: 'rownumberer'
                                                            },
                                                            {
                                                                text: i18n.getKey('useableDevices'),
                                                                dataIndex: 'device',
                                                                tdCls: 'vertical-middle',
                                                                width: 150,
                                                                xtype: 'componentcolumn',
                                                                renderer: function (value, metadata, record) {
                                                                    
                                                                    metadata.tdAttr = 'data-qtip="查看机台"';
                                                                    return {
                                                                        xtype: 'displayfield',
                                                                        value: '<a href="#")>' + value.idReference + '</a>',
                                                                        listeners: {
                                                                            render: function (display) {
                                                                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                                                ela.on("click", function () {
                                                                                    JSOpen({
                                                                                        id: 'useabledevicespage',
                                                                                        url: path + "partials/mmaterialprocess/useabledevices/main.html?_id=" + value['idReference'],
                                                                                        title: i18n.getKey('useableDevices'),
                                                                                        refresh: true
                                                                                    });
                                                                                });
                                                                            }
                                                                        }
                                                                    };
                                                                }
                                                            },
                                                            {
                                                                text: i18n.getKey('machine') + i18n.getKey('efficiency'),
                                                                dataIndex: 'efficiency',
                                                                tdCls: 'vertical-middle',
                                                                width: 100
                                                            },
                                                            {
                                                                text: i18n.getKey('前置时间'),
                                                                dataIndex: 'leadTime',
                                                                tdCls: 'vertical-middle',

                                                            }, {
                                                                text: i18n.getKey('后置时间'),
                                                                dataIndex: 'postTime',
                                                                tdCls: 'vertical-middle',
                                                                flex: 1
                                                            }
                                                        ]
                                                    }
                                                ]
                                            });
                                            win.show();
                                        })
                                    }
                                }
                            }
                        }
                    }
                },
                {
                    text: i18n.getKey('itemsCount'),
                    dataIndex: 'itemsCount',
                    itemId: 'itemsCount'
                },
                {
                    text: i18n.getKey('输出的UMU'),
                    dataIndex: 'io',
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看输出物料"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>' + value.idReference + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        JSOpen({
                                            id: 'umupage' + JSGetUUID(),
                                            url: path + "partials/mmaterialprocess/umu/main.html?_id=" + value['idReference'],
                                            title: i18n.getKey('check') + i18n.getKey('UMU'),
                                            refresh: true
                                        });
                                    });
                                }
                            }
                        };
                    }
                }]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    id: 'description',
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    name: 'io.idReference',
                    itemId: 'UMU',
                    xtype: 'gridcombo',
                    fieldLabel: i18n.getKey('输出的UMU'),
                    displayField: 'name',
                    valueField: '_id',
                    store: UMUStore,
                    multiSelect: false,
                    isLike: false,
                    editable: false,
                    matchFieldWidth: false,
                    defaultListConfig: {
                        emptyText: '',
                        loadingText: 'Loading...',
                        loadingHeight: 70,
                        minWidth: 70,
                        maxHeight: 350,
                        shadow: 'sides'
                    },
                    gridCfg: {
                        store: UMUStore,
                        height: 300,
                        width: 550,
                        tbar: {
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
                                    labelWidth: 40
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('name'),
                                    name: 'name',
                                    labelWidth: 40
                                },
                                '->',
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('search'),
                                    handler: controller.searchTech,
                                    width: 80
                                },
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('clear'),
                                    handler: controller.clearParams,
                                    width: 80
                                }
                            ]
                        },
                        columns: [
                            {
                                xtype: 'rownumberer',
                                width: 40
                            },
                            {
                                text: i18n.getKey('id'),
                                width: 80,
                                tdCls: 'vertical-middle',
                                dataIndex: '_id'
                            },
                            {
                                text: i18n.getKey('name'),
                                flex: 1,
                                tdCls: 'vertical-middle',
                                dataIndex: 'name'
                            }
                        ],
                        bbar: Ext.create('Ext.PagingToolbar', {
                            store: UMUStore,
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        })
                    }
                }
            ]
        }
    });
})

