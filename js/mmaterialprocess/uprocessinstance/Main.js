/**
 * Created by nan on 2019/4/23.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.umuinstance.store.UMUInstanceStore'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.uprocessinstance.controller.Controller');
    var UMUInstanceStore = Ext.create('CGP.mmaterialprocess.umuinstance.store.UMUInstanceStore');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('uprocessinstance'),
        block: 'mmaterialprocess/uprocessinstance',
        editPage: 'edit.html',
        tbarCfg: {
            disabledButtons: ['create', 'delete'],
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: "UMU_edit",
                        url: path + 'partials/mmaterialprocess/uprocessinstance/edit.html',
                        title: i18n.getKey('create') + i18n.getKey('uprocessinstance'),
                        refresh: true
                    });
                }
            },
            btnHelp: {
                iconCls: 'icon_query',
                text: i18n.getKey('查看工序流程图'),
                width: 150,
                handler: function () {
                    controller.checkProcessSchema(page);
                }
            }
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.uprocessinstance.store.UProcessInstanceStore', {}),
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
                    id: "uprocessinstance_edit",
                    url: path + 'partials/mmaterialprocess/uprocessinstance/edit.html?id=' + record.get('_id'),
                    title: i18n.getKey('check') + i18n.getKey('uprocessinstance') + '(' + record.get('_id') + ')',
                    refresh: true
                });
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id'
                },{
                    text: i18n.getKey('operation'),
                    sortable: false,
                    itemId: 'operation',
                    minWidth: 105,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        var preprocessId = record.getId();
                        return {
                            xtype: 'toolbar',
                            layout: 'column',
                            style: 'padding:0',
                            items: [
                                {
                                    text: i18n.getKey('options'),
                                    width: '100%',
                                    flex: 1,
                                    menu: {
                                        xtype: 'menu',
                                        items: [
                                            {
                                                text: i18n.getKey('查看工序流程图'),
                                                handler: function () {
                                                    controller.checkProcessSchema(page,preprocessId);
                                                }
                                            }
                                        ]
                                    }
                                }
                            ]
                        }
                    }
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    itemId: 'description',
                    width: 300
                },
                {
                    text: i18n.getKey('jobTimes'),
                    dataIndex: 'jobTimes',
                    itemId: 'jobTimes',
                    width: 100
                },
                {
                    text: i18n.getKey('输入物料'),
                    dataIndex: 'inputs',
                    width: 150,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value && value.length > 0) {
                            
                            metadata.tdAttr = 'data-qtip="查看输入物料"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看输入物料</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            controller.showInputOrOutPut('查看输入物料', value);
                                        });
                                    }
                                }
                            };
                        } else {
                            return null;
                        }
                    }
                },
                {
                    text: i18n.getKey('输出物料'),
                    dataIndex: 'outputs',
                    width: 150,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value && value.length > 0) {
                            metadata.tdAttr = 'data-qtip="查看输出物料"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看输出物料</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            controller.showInputOrOutPut('查看输出物料', value);
                                        });
                                    }
                                }
                            };
                        } else {
                            return null;
                        }
                    }
                },
                {
                    text: i18n.getKey('原来的工序'),
                    dataIndex: 'core',
                    itemId: 'core',
                    width: 150,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value) {
                            metadata.tdAttr = 'data-qtip="查看原来的工序"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看原来的工序</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            controller.showCore('查看原来的工序', value)
                                        })
                                    }
                                }
                            }
                        } else {
                            return null;
                        }
                    }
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
                        } else {
                            return null;
                        }
                    }
                },
                {
                    text: i18n.getKey('前工序'),
                    dataIndex: 'preProcessInstances',
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value && value.length > 0) {
                            metadata.tdAttr = 'data-qtip="查看前工序"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看前工序</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var win = Ext.create('CGP.mmaterialprocess.uprocessinstance.view.CheckPreprocessInstanceWindow', {
                                                includeIds: value
                                            });
                                            win.show();
                                        });
                                    }
                                }
                            };
                        }
                    }
                },
            ]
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
                }
            ]
        }
    });
})

