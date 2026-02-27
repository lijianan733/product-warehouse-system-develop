/**
 * Created by nan on 2019/4/23.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.loadingloss.store.LoadingLossStore',
    'CGP.mmaterialprocess.workingunit.model.WorkingUnitsModel'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('loadingLoss'),
        block: 'mmaterialprocess/loadingloss',
        editPage: 'edit.html',
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.loadingloss.store.LoadingLossStore', {
                autoLoad: true,
            }),
            frame: false,
            columnDefaults: {
                tdCls: 'vertical-middle',
                autoSizeColumn: true
            },
            columns: [
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                },
                {
                    dataIndex: 'loss',
                    text: i18n.getKey('lossRate'),
                },
                {
                    dataIndex: 'mmuId',
                    text: i18n.getKey('MMU'),
                },
                {
                    dataIndex: 'workingUnitIds',
                    text: i18n.getKey('workingUnit'),
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看"';
                        if (value && value.length > 0) {
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var workingUnitIds = Ext.create('Ext.data.Store', {
                                                data: [],
                                                model: 'CGP.mmaterialprocess.workingunit.model.WorkingUnitsModel',
                                                proxy: {
                                                    type: 'memory'
                                                },
                                            });
                                            var win = Ext.create('Ext.window.Window', {
                                                modal: true,
                                                constrain: true,
                                                width: 600,
                                                height: 500,
                                                layout: 'fit',
                                                title: i18n.getKey('check') + i18n.getKey('workingUnit'),
                                                items: [
                                                    {
                                                        xtype: 'grid',
                                                        autoScroll: true,
                                                        store: workingUnitIds,
                                                        bbar: {//底端的分页栏
                                                            xtype: 'pagingtoolbar',
                                                            store: workingUnitIds,
                                                        },
                                                        columns: [
                                                            {
                                                                text: i18n.getKey('id'),
                                                                dataIndex: '_id',
                                                                xtype: 'componentcolumn',
                                                                renderer: function (value, metaData, record, rowIndex) {
                                                                    return {
                                                                        xtype: 'displayfield',
                                                                        value: "<a href='#'>" + value + "</font>",
                                                                        listeners: {
                                                                            render: function (display) {
                                                                                display.getEl().on("click", function () {
                                                                                    JSOpen({
                                                                                        id: 'processfeaturepage',
                                                                                        url: path + 'partials/mmaterialprocess/processefficiencyfeature/main.html?_id=' + record.get('_id'),
                                                                                        title: i18n.getKey('processEfficiencyFeature'),
                                                                                        refresh: true
                                                                                    })
                                                                                });
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            },
                                                            {
                                                                text: i18n.getKey('manPowerQty'),
                                                                dataIndex: 'manPowerQty',
                                                                itemId: 'manPowerQty',
                                                            },
                                                            {
                                                                text: i18n.getKey('code'),
                                                                dataIndex: 'code',
                                                                itemId: 'code',
                                                            },
                                                            {
                                                                text: i18n.getKey('rate'),
                                                                dataIndex: 'rate',
                                                                itemId: 'rate',
                                                                renderer: function (v) {
                                                                    return v.value + v.unit;
                                                                }
                                                            },
                                                            {
                                                                text: i18n.getKey('device'),
                                                                dataIndex: 'device',
                                                                itemId: 'device',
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
                                                    }
                                                ],
                                                listeners: {
                                                    afterrender: function () {
                                                        var me = this;
                                                        var grid = me.items.items[0];
                                                        setTimeout(function () {
                                                            var url = mBomApiPath + 'api/eds/workingunits?page=1&start=0&limit=25&filter=' +
                                                                '[{"name":"includeIds","value":"[' + value.toString() + ']","type":"string"}]';
                                                            JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                                                                if (success) {
                                                                    var responseText = Ext.JSON.decode(response.responseText);
                                                                    grid.store.proxy.data = responseText.data.content;
                                                                    grid.store.load();
                                                                }
                                                            });
                                                        }, 500)
                                                    }
                                                }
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
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
            ]
        }
    });
});

