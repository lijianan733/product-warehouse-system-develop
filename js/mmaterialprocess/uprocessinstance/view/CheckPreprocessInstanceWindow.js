/**
 * Created by nan on 2020/3/17.
 */
Ext.define("CGP.mmaterialprocess.uprocessinstance.view.CheckPreprocessInstanceWindow", {
    extend: 'Ext.window.Window',
    modal: true,
    width: 1200,
    height: '70%',
    layout: 'fit',
    title: '前处理',
    constrain: true,
    includeIds: null,
    initComponent: function () {
        var me = this;
        var controller=Ext.create('CGP.mmaterialprocess.uprocessinstance.controller.Controller');
        me.items = [
            {
                xtype: 'grid',
                store: Ext.create('CGP.mmaterialprocess.uprocessinstance.store.UProcessInstanceStore', {
                    params: {
                        filter: Ext.JSON.encode([{
                            name: 'includeIds',
                            type: 'string',
                            value: '[' + me.includeIds.toString() + ']'
                        }])
                    }
                }),
                columns: [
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
                        dataIndex: 'output',
                        tdCls: 'vertical-middle',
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
                        tdCls: 'vertical-middle',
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
                    ,
                ]
            }
        ]
        me.callParent();
    }
})
