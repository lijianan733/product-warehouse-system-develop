/**
 * Created by nan on 2020/3/17.
 */
Ext.Loader.syncRequire(['Ext.ux.data.proxy.PagingMemoryProxy']);
Ext.define('CGP.mmaterialprocess.uprocessinstance.view.PreProcessInstancesGrid', {
    extend: 'Ext.grid.Panel',
    itemId: 'preProcessInstancesGrid',
    value: null,//初始的数据集
    setValue: function (data) {
        var me = this;
        if (data.preProcessInstances) {
            Ext.create('CGP.mmaterialprocess.uprocessinstance.store.UProcessInstanceStore', {
                listeners: {
                    load: function (store, records) {
                        me.store.proxy.data = records;
                        me.store.load();
                    }
                }
            });
        }
    },
    /**
     * 设置只读，
     * 把工具栏和actioncolumn列隐藏
     * @param isReadOnly
     */
    setReadOnly: function (isReadOnly) {
        var me = this;
        me.isReadOnly = isReadOnly;
        var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
        var actionColumn = me.headerCt.getGridColumns()[0];
        if (me.rendered == true) {
            if (isReadOnly) {
                actionColumn.hide();
                toolbar.hide();
            } else {
                actionColumn.show();
                toolbar.show();
            }
        } else {
            me.on('afterrender', function () {
                
                if (isReadOnly) {
                    toolbar.hide();
                } else {
                    toolbar.show();
                }
            }, this, {
                single: true
            })
        }
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.uprocessinstance.controller.Controller');
        var UMUInstanceStore = Ext.create('CGP.mmaterialprocess.umuinstance.store.UMUInstanceStore');
        me.store = Ext.create('Ext.data.Store', {
            proxy: {
                type: 'pagingmemory'
            },
            model: 'CGP.mmaterialprocess.uprocessinstance.model.UProcessInstanceModel',
            data: me.value || []
        });
        me.columns = [
            {
                text: i18n.getKey('id'),
                dataIndex: '_id',
                tdCls: 'vertical-middle',
                itemId: 'id'
            },
            {
                text: i18n.getKey('description'),
                dataIndex: 'description',
                itemId: 'description',
                tdCls: 'vertical-middle',
                width: 300
            },
            {
                text: i18n.getKey('jobTimes'),
                dataIndex: 'jobTimes',
                itemId: 'jobTimes',
                tdCls: 'vertical-middle',
                width: 100
            },
            {
                text: i18n.getKey('输入'),
                dataIndex: 'inputs',
                tdCls: 'vertical-middle',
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
                dataIndex: 'outputs',
                width: 150,
                tdCls: 'vertical-middle',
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
                tdCls: 'vertical-middle',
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
                tdCls: 'vertical-middle',
                width: 200,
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
                tdCls: 'vertical-middle',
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
        ];
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                handler: function (btn) {
                    var outGridStore = btn.ownerCt.ownerCt.store;
                    var win = Ext.create('CGP.mmaterialprocess.uprocessinstance.view.addPreprocessInstanceWindow', {
                        excludeIds: [],
                        outGridStore: outGridStore
                    });
                    win.show();
                }
            }
        ];
        me.bbar = Ext.create('Ext.PagingToolbar', {
            store: me.store,
            displayInfo: true, //是否显示，分页信息
            displayMsg: 'Displaying {0} - {1} of {2}', //显示的分页信息
            emptyMsg: i18n.getKey('noData')
        });

        me.callParent();
    }
})
