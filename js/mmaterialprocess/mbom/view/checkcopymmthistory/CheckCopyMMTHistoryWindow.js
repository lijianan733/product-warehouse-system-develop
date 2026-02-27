/**
 * Created by nan on 2020/1/20.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.checkcopymmthistory.CheckCopyMMTHistoryWindow', {
    extend: 'Ext.window.Window',
    requires: ['Ext.ux.data.proxy.PagingMemoryProxy'],
    width: '70%',
    height: '70%',
    modal: true,
    constrain: true,
    mmtId: null,
    smtId: null,
    layout: 'fit',
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('物料') + '(' + me.mmtId + ')' + i18n.getKey('复制历史');
        var allowSMTId = [];
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/productMaterialsRelationship/' + me.mmtId  + '/smts',
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    allowSMTId = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        var onlyMMTStore = Ext.create('CGP.mmaterialprocess.mbom.store.SMaterial', {
            autoLoad: true,
            params: {
                filter: Ext.JSON.encode([{
                    name: 'includeIds',
                    type: 'string',
                    value: '[' + allowSMTId.toString() + ']'
                }])
            }
        });
        me.items = [
            {
                xtype: 'grid',
                itemId: 'historyGrid',
                autoScroll: true,
                store: Ext.create('Ext.data.Store', {
                    groupField: 'newMMTId',
                    fields: [
                        '_id',
                        'clazz',
                        'key',
                        'smtId',
                        'mmtId',
                        'newMMTId',
                        'comment',
                        'context',
                        'sourceConfigId',
                        'targetConfigId',
                        'category',
                        'oldNewIdMap',
                        'modifiedDate'
                    ],
                    data: [],
                    proxy: {
                        type: 'memory'
                    }
                }),
                features: [
                    {
                        ftype: 'grouping',
                        startCollapsed: true,
                        groupHeaderTpl: Ext.create('Ext.XTemplate',
                            i18n.getKey('生成的新MMT') + '：',
                            '<span style="color:green;">{name}</span>' +
                            ' <span>{rows:this.getCreateData}</span>',
                            {
                                getCreateData: function (rows) {
                                    console.log(rows);
                                    var modifiedDate = rows[rows.length - 1].get('modifiedDate');
                                    return Ext.Date.format(new Date(modifiedDate), 'Y/m/d H:i');
                                }
                            }
                        )
                    }
                ],
                tbar: [
                    {
                        name: 'SMT',
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('关联的SMT'),
                        itemId: 'smt',
                        store: onlyMMTStore,
                        displayField: 'name',
                        width: 450,
                        listConfig: {
                            emptyText: '无关联的SMT'
                        },
                        allowBlank:false,
                        valueField: '_id',
                        editable: false,
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('search'),
                        iconCls: 'icon_query',
                        handler: function (btn) {
                            var data = [];
                            var data1 = [];//qris的数据
                            var data2 = [];//预处理的数据
                            var smt = btn.ownerCt.getComponent('smt');
                            var win = btn.ownerCt.ownerCt.ownerCt;
                            var smtId = smt.getValue();
                            var mmtId = win.mmtId = win.mmtId;
                            var grid = win.getComponent('historyGrid');
                            var store = grid.store;
                            if (smt.isValid()) {
                                store.proxy.data = [];
                                store.load();
                                win.el.mask('查询中..');
                                setTimeout(function () {
                                    Ext.Ajax.request({
                                        url: mBomApiPath + 'api/eds/material/copyHistory/mmt/' + mmtId + '/smt/' + smtId,
                                        method: 'GET',
                                        async: false,
                                        headers: {
                                            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                        },
                                        success: function (response) {
                                            var responseMessage = Ext.JSON.decode(response.responseText);
                                            if (responseMessage.success) {
                                                data1 = responseMessage.data;

                                            } else {
                                                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                            }
                                        },
                                        failure: function (response) {
                                            var responseMessage = Ext.JSON.decode(response.responseText);
                                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                        }
                                    });
                                    Ext.Ajax.request({
                                        url: preApiPath + 'api/prepss/prePssConfigSyncRecords?mmtId=' + mmtId + '&smtId=' + smtId,
                                        method: 'GET',
                                        async: false,
                                        headers: {
                                            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                        },
                                        success: function (response) {
                                            var responseMessage = Ext.JSON.decode(response.responseText);
                                            if (responseMessage.success) {
                                                data2 = responseMessage.data;

                                            } else {
                                                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                            }
                                        },
                                        failure: function (response) {
                                            var responseMessage = Ext.JSON.decode(response.responseText);
                                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                        }
                                    });
                                    for (var i = 0; i < data1.length; i++) {
                                        var newMMTId = data1[i][0].newMMTId;
                                        var key = data1[i][0].key;
                                        for (var j = 0; j < data2.length; j++) {
                                            if (key == data2[j].key) {
                                                data2[j].newMMTId = newMMTId;
                                                data1[i].push(data2[j]);
                                            }
                                        }
                                    }
                                    for (var i = 0; i < data1.length; i++) {
                                        data = data.concat(data1[i]);
                                    }
                                    win.el.unmask();
                                    store.proxy.data = data;
                                    store.load(function () {
                                        //加载后折叠结果
                                        grid.getView().features[0].collapseAll();
                                    });
                                }, 200)
                            }
                        }
                    }
                ],
                columns: [
                    {
                        dataIndex: 'comment',
                        flex: 1,
                        menuDisabled: true,
                        tdCls: 'vertical-middle',
                        text: i18n.getKey('comment')
                    },
                    {
                        dataIndex: 'oldNewIdMap',
                        text: i18n.getKey('新旧配置映射'),
                        xtype: 'componentcolumn',
                        tdCls: 'vertical-middle',
                        menuDisabled: true,
                        flex: 1,
                        renderer: function (value, metadata, record) {
                            metadata.tdAttr = 'data-qtip="查看新旧配置映射"';
                            if (Ext.Object.isEmpty(value)) {
                                return null;
                            } else {
                                var map = [];
                                for (var i in value) {
                                    map.push({
                                        oldConfig: i,
                                        newConfig: value[i]
                                    });
                                }
                                var pagingStore = Ext.create('Ext.data.Store', {
                                    proxy: {
                                        type: 'pagingmemory', // 指定使用PagingMemoryProxy控制读取内存数据，需要导入'Ext.ux.data.PagingMemoryProxy'
                                        root: 'data'
                                    },
                                    pageSize: 25,
                                    fields: [
                                        'oldConfig',
                                        'newConfig'
                                    ],
                                    data: map
                                });
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>查看新旧配置映射</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                Ext.create('Ext.window.Window', {
                                                    layout: 'fit',
                                                    modal: true,
                                                    title: i18n.getKey('新旧配置映射'),
                                                    items: [
                                                        {
                                                            xtype: 'grid',
                                                            autoScroll: true,
                                                            width: 400,
                                                            height: 500,
                                                            columns: [
                                                                {
                                                                    dataIndex: 'oldConfig',
                                                                    text: i18n.getKey('旧配置Id'),
                                                                    flex: 1
                                                                }, {
                                                                    text: i18n.getKey('新生成配置Id'),
                                                                    dataIndex: 'newConfig',
                                                                    flex: 1
                                                                }
                                                            ],
                                                            bbar: Ext.create('Ext.PagingToolbar', {
                                                                store: pagingStore,
                                                                emptyMsg: i18n.getKey('noData')
                                                            }),
                                                            store: pagingStore
                                                        }
                                                    ]
                                                }).show();
                                            });
                                        }
                                    }
                                };
                            }
                        }
                    }
                ],

            }
        ];
        me.callParent();
    }

})
