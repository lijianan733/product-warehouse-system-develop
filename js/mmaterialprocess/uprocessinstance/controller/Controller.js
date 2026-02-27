/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.uprocessinstance.controller.Controller', {
    saveValue: function () {

    },
    /**
     *     获取到指定物料的详情
     */
    getMMDetail: function (mmId) {
        var materialDetail = null;
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materialDTOs/' + mmId,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    materialDetail = responseMessage.data.material;

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return materialDetail;
    },
    searchTech: function () {
        var queries = [];
        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();
        var params = {};
        for (var i = 0; i < items.length; i++) {
            var query = {};
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            query.name = items[i].name;
            if (!Ext.isEmpty(items[i].isLike) && !items[i].isLike) {
                query.value = items[i].getValue();
            } else if (Ext.isEmpty(items[i].isLike) || items[i].isLike) {
                query.value = '%' + items[i].getValue() + '%'
            }
            if (Ext.isNumber(query.value)) {
                query.type = 'number';
            } else {
                query.type = 'string';
            }
            queries.push(query);
        }
        if (queries.length > 0) {
            store.proxy.extraParams = {
                filter: Ext.JSON.encode(queries)
            }
        } else {
            store.proxy.extraParams = null;
        }

        store.loadPage(1);
    },
    clearParams: function () {

        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();

        for (var i = 0; i < items.length; i++) {
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            items[i].setValue('');
        }
        store.proxy.extraParams = null;
    },
    /**
     * 查看输入输出
     * @param title
     * @param value
     */
    showInputOrOutPut: function (title, value) {
        var win = Ext.create('Ext.window.Window', {
            title: title,
            modal: true,
            constrain: true,
            items: [
                {
                    xtype: 'grid',
                    autoScroll: true,
                    width: 500,
                    height: 200,
                    store: Ext.create('Ext.data.Store', {
                        proxy: {
                            type: 'memory'
                        },
                        fields: [
                            {
                                name: 'material',
                                type: 'object'
                            },
                            {
                                name: 'qty',
                                type: 'number'
                            },
                            {
                                name: 'loss',
                                type: 'object'
                            },
                            {
                                name: 'clazz',
                                type: 'string',
                                defaultValue: 'com.qpp.qris.prepss.domain.process.UProcessIO'
                            }
                        ],
                        data: value || []
                    }),
                    columns: [
                        {
                            tdCls: 'vertical-middle',
                            xtype: 'rownumberer'
                        },
                        {
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('UMUInstance'),
                            dataIndex: 'material',
                            width: 150,
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata, record) {
                                console.log(value)
                                metadata.tdAttr = 'data-qtip="查看UMUInstance"';
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>' + (value.idReference || value._id) + '</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                JSOpen({
                                                    id: 'umuinstancepage' + JSGetUUID(),
                                                    url: path + "partials/mmaterialprocess/umuinstance/main.html?_id=" + (value.idReference || value._id),
                                                    title: i18n.getKey('check') + i18n.getKey('UMUInstance'),
                                                    refresh: true
                                                });
                                            });
                                        }
                                    }
                                };
                            }
                        },
                        {
                            text: i18n.getKey('qty'),
                            dataIndex: 'qty',
                            itemId: 'qty',
                            tdCls: 'vertical-middle',
                        },
                        {
                            text: i18n.getKey('materialLoss'),
                            dataIndex: 'loss',
                            itemId: 'loss',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            renderer: function (value, mateData, record) {
                                var result = '';
                                if (value) {
                                    result += i18n.getKey('minLoss') + ':' + (value.minloss || 0) + ',<br>'
                                    result += i18n.getKey('lossBase') + ':' + (value.lossBase || 0) + ',<br>'
                                    result += i18n.getKey('lossRatio') + ':' + (value.lossRatio || 0) + ''
                                }
                                return '<div style="white-space:normal;word-wrap:break-word; overflow:hidden;">' + result + '</div>'
                            }

                        }
                    ]
                }
            ]
        });
        win.show();
    },
    /**
     * 查看处理工艺
     * @param title
     * @param value
     */
    showCore: function (title, value) {
        var win = Ext.create('Ext.window.Window', {
            title: title,
            modal: true,
            constrain: true,
            items: [
                {
                    xtype: 'grid',
                    autoScroll: true,
                    minHeight: 100,
                    maxHeight: 200,
                    width: 450,
                    store: Ext.create('Ext.data.Store', {
                        autoSync: true,
                        fields: [
                            {

                                name: 'idReference',
                                type: 'string'
                            },
                            {
                                name: 'clazz',
                                type: 'string'
                            },
                            {
                                name: 'itemsCount',
                                type: 'int'
                            }
                        ], data: value || [],
                    }),
                    columns: [
                        {
                            xtype: 'rownumberer',
                            tdCls: 'vertical-middle',
                            width: 60
                        },
                        {
                            text: i18n.getKey('UProcess') + i18n.getKey('id'),
                            dataIndex: 'idReference',
                            width: 120,
                            itemId: 'id',
                            tdCls: 'vertical-middle',
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="查看' + value + '"';
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>' + value + '</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                JSOpen({
                                                    id: "uprocesspage" + JSGetUUID(),
                                                    url: path + 'partials/mmaterialprocess/uprocess/main.html?_id=' + value,
                                                    title: i18n.getKey('check') + i18n.getKey('UProcess'),
                                                    refresh: true
                                                });
                                            });
                                        }
                                    }
                                };
                            }
                        },
                        {
                            text: i18n.getKey('itemsCount'),
                            dataIndex: 'itemsCount',
                            tdCls: 'vertical-middle',
                            itemId: 'itemsCount',
                            width: 100
                        }, {
                            text: i18n.getKey('type'),
                            dataIndex: 'clazz',
                            itemId: 'clazz',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            renderer: function (value) {
                                return value.split('.').pop();
                            }

                        }
                    ]
                }
            ]
        });
        win.show();
    },
    checkProcessSchema: function (page, preprocessId) {
        var store = Ext.create('CGP.mmaterialprocess.uprocessinstance.store.UProcessInstanceStore');
        Ext.create('Ext.window.Window', {
            width: 600,
            modal: true,
            title: i18n.getKey('绘图数据'),
            bodyPadding: '20px',
            height: 250,
            items: [{
                xtype: 'gridcombo',
                itemId: 'topProcessIds',
                name: "topProcessIds",
                fieldLabel: i18n.getKey('顶层工序'),
                displayField: 'description',
                valueField: '_id',
                store: store,
                hidden: !Ext.isEmpty(preprocessId) ? true : false,
                //matchFieldWidth: false,
                multiSelect: true,
                autoScroll: true,
                editable: false,
                haveReset: true,
                maxHeight: 600,
                //height: 500,
                width: 530,
                isHiddenCheckSelected: false,
                filterCfg: {
                    height: 80,
                    width: 350,
                    layout: {
                        type: 'column',
                        columns: 2
                    },

                    items: [
                        {
                            name: '_id',
                            xtype: 'textfield',
                            hideTrigger: true,
                            fieldLabel: i18n.getKey('id'),
                            itemId: 'id',
                            isLike: false,
                        }
                    ]
                },
                gridCfg: {
                    height: 280,
                    autoScroll: true,
                    selType: 'checkboxmodel',
                    //hideHeaders : true,
                    columns: [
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
                            text: i18n.getKey('name'),
                            dataIndex: 'description',
                            flex: 1
                        }
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: store,
                        /*
                         displayInfo: true,  //是否显示，分页信息
                         */
                        /*
                         displayMsg: 'Displaying {0} - {1} of {2}', //显示的分页信息
                         */
                        emptyMsg: i18n.getKey('noData')
                    })
                }
            },
                {
                    fieldLabel: i18n.getKey('绘图方向'),
                    xtype: 'combo',
                    name: 'rankdir',
                    itemId: 'rankdir',
                    width: 530,
                    value: 'BT',
                    editable: false,
                    allowBlank: false,
                    displayField: 'name',
                    valueField: 'value',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [{name: '由上至下', value: 'TB'}, {
                            name: '由下至上',
                            value: 'BT'
                        }, {name: '由左至右', value: 'LR'}, {name: '由右至左', value: 'RL'}]
                    })
                }
            ],
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var rankdirWin = btn.ownerCt.ownerCt;
                    var rankdir = rankdirWin.getComponent('rankdir').getValue();
                    var topProcessIds = rankdirWin.getComponent('topProcessIds').getSubmitValue();
                    if (!Ext.isEmpty(preprocessId)) {
                        topProcessIds.push(preprocessId);
                    }
                    var jsonData = {
                        rankDir: rankdir,
                        directed: true,
                        topProcessIds: topProcessIds
                    };
                    var url = preApiPath + 'api/prepss/processDiagrams/byTopProcessId';
                    var title = i18n.getKey('查看工序流程图(工序：' + topProcessIds + ')');
                    JSCheckBOMSVG(url, title, jsonData);
                    rankdirWin.close();
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function () {
                    this.ownerCt.ownerCt.close();
                }
            }]
        }).show();
    }

});
