/**
 * Created by nan on 2020/3/17.
 */

Ext.define("CGP.mmaterialprocess.uprocessinstance.view.addPreprocessInstanceWindow", {
    extend: 'Ext.window.Window',
    modal: true,
    width: 1200,
    height: '70%',
    selectedRecord: null,//保存选中的记录
    layout: 'fit',
    title: '选择UProcessInstance',
    constrain: true,
    maximizable: true,
    excludeIds: null,//已经拥有的记录ids
    outGridStore: null,//gridpanel的store
    initComponent: function () {
        var me = this;
        me.selectedRecord = new Ext.util.MixedCollection();
        var unAddProductStore = Ext.create('CGP.mmaterialprocess.uprocessinstance.store.UProcessInstanceStore', {
            params: {
                filter: Ext.JSON.encode([{
                    name: 'excludeIds',
                    type: 'string',
                    value: '[' + me.excludeIds.toString() + ']'
                }])
            }
        });
        var grid = me.grid = Ext.create('CGP.common.commoncomp.QueryGrid', {
            gridCfg: {
                autoScroll: true,
                editAction: false,//是否启用edit的按钮
                deleteAction: false,//是否启用delete的按钮
                store: unAddProductStore,
                selType: 'checkboxmodel',
                viewConfig: {
                    enableTextSelection: true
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
                        width: 300
                    },
                    {
                        text: i18n.getKey('jobTimes'),
                        dataIndex: 'jobTimes',
                        itemId: 'jobTimes',
                        width: 100
                    },
                    {
                        text: i18n.getKey('输入'),
                        dataIndex: 'inputs',
                        width: 150,
                        xtype: 'componentcolumn',
                        renderer: function (value, metadata, record) {
                            if (value && value.length > 0) {
                                
                                metadata.tdAttr = 'data-qtip="查看输入"';
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>查看输入</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                controller.showInputOrOutPut('查看输入', value);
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
                        text: i18n.getKey('输出'),
                        dataIndex: 'output',
                        width: 150,
                        xtype: 'componentcolumn',
                        renderer: function (value, metadata, record) {
                            if (value && value.length > 0) {
                                metadata.tdAttr = 'data-qtip="查看输出"';
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>查看输出</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                controller.showInputOrOutPut('查看输出', value);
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
                    }
                ],
                listeners: {
                    //选中时加到collection集合中
                    'select': function (checkModel, record) {
                        me.selectedRecord.add(record.get("id"), record.data);
                    },
                    //取消选中时 从集合中去除
                    'deselect': function (checkModel, record, index, eOpts) {
                        me.selectedRecord.removeAtKey(record.get("id"));
                    }
                }
            },
            filterCfg: {
                width: '100%',
                height: 60,
                layout: {
                    type: 'table',
                    columns: 3
                },
                header: false,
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
        unAddProductStore.on('load', function (store, records, options) {
            //遍历collection恢复翻页选中的产品
            Ext.Array.each(me.selectedRecord, function () {
                for (var i = 0; i < records.length; i++) {
                    var record = records[i];
                    if (me.selectedRecord.get(record.getId())) {
                        grid.grid.getSelectionModel().select(i, true, false);    //选中record，并且保持现有的选择，不触发选中事件
                    } else {
                        grid.grid.getSelectionModel().deselect(i, true);
                    }
                }
            });
        });
        me.items = [grid];
        me.grid = grid;
        me.bbar = [
            '->',
            /*      {
             text: i18n.getKey('ok'),
             iconCls: 'icon_agree',
             handler: function (btn) {
             controller.patchCreateEnableProduct(me);
             }
             },*/
            {
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    if (me.selectedRecord.getCount() > 0) {
                        me.outGridStore.add(me.selectedRecord.items);
                        win.close();
                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), '请先选择要添加的UProcessInstance');
                    }
                }
            },
            {
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    me.close();
                }
            }
        ];
        me.callParent(arguments);
    }
});
