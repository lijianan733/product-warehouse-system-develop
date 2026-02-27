/**
 * Created by nan on 2021/6/28
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.loadingloss.model.LoadingLossModel',
    'CGP.common.commoncomp.MBomMaterialSelectField',
    'CGP.mmaterialprocess.workingunit.store.WorkingUnitsStore',
    'CGP.mmaterialprocess.workingunit.model.WorkingUnitsModel'
])
Ext.onReady(function () {
    var workingUnitIds = Ext.create('Ext.data.Store', {
        data: [],
        model: 'CGP.mmaterialprocess.workingunit.model.WorkingUnitsModel',
        proxy: {
            type: 'memory'
        },
    });
    var store = Ext.create('Ext.data.TreeStore', {
        root: {
            expanded: true,
            children: [
                {text: "detention", leaf: true},
                {
                    text: "homework", expanded: true, children: [
                        {text: "book report", leaf: true},
                        {text: "alegrbra", leaf: true}
                    ]
                },
                {text: "buy lottery tickets", leaf: true}
            ]
        }
    });
    var page = Ext.widget({
        block: 'mmaterialprocess/loadingloss',
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.loadingloss.model.LoadingLossModel',
            remoteCfg: false,
            columnCount: 1,
            isValidForItems: true,
            useForEach: true,
            fieldDefaults: {
                labelAlign: 'left',
            },
            defaults: {
                margin: '5 25 5 25'

            },
            items: [
                {
                    xtype: 'textfield',
                    itemId: '_id',
                    name: '_id',
                    hidden: true,
                    allowBlank: true,
                    fieldLabel: i18n.getKey('_id')
                },
                {
                    xtype: 'textfield',
                    itemId: 'description',
                    name: 'description',
                    fieldLabel: i18n.getKey('description')
                },
                {
                    xtype: 'hiddenfield',
                    itemId: 'clazz',
                    name: 'clazz',
                    value: 'com.qpp.qris.eds.domain.loss.config.MaterialLoadingLossDescription'
                },
                {
                    xtype: 'numberfield',
                    itemId: 'loss',
                    name: 'loss',
                    allowBlank: false,
                    anchor: '100%',
                    maxValue: 1,
                    minValue: 0,
                    allowDecimals: true,
                    step: 0.01,
                    fieldLabel: i18n.getKey('lossRate')
                },
                {
                    xtype: 'mbommaterialselectfield',
                    itemId: 'mmuId',
                    name: 'mmuId',
                    vtype: 'isMMU',
                    infoUrl: mBomApiPath + 'api/eds/materials/{recordId}',
                    fieldLabel: i18n.getKey('mmu'),
                    treePanelConfig: {
                        listeners: {
                            beforeselect: function (selectModel, selectedRecord, disSelectedRecord) {
                                if (selectedRecord.get('type') == 'MaterialType') {
                                    console.log('11111111111');
                                    return false;
                                } else {
                                    console.log('22222222222');
                                    return true;
                                }
                            },
                            beforeitemclick: function (view, record, HTMLElement, index, e, eOpts) {
                                console.log('33333');

                            }
                        }
                    },
                    diySetValue: function (data) {
                        var me = this;
                        me.setInitialValue([data]);
                    }
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    itemId: 'workingUnitIds',
                    name: 'workingUnitIds',
                    fieldLabel: i18n.getKey('workingUnit'),
                    width: 950,
                    allowBlank: false,
                    autoScroll: true,
                    maxHeight: 350,
                    labelAlign: 'top',
                    minHeight: 100,
                    winTitle: i18n.getKey('workingUnit'),
                    dataWindowCfg: {
                        width: 950
                    },
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                autoLoad: true,
                                clazz: 'CGP.mmaterialprocess.workingunit.store.WorkingUnitsStore',
                            },
                        },
                        filterCfg: {
                            header: false,
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('id'),
                                    isLike: false,
                                    itemId: '_id',
                                },
                                {
                                    name: 'description',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('description'),
                                    itemId: 'description'
                                }
                            ]
                        }
                    },
                    gridConfig: {
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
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
                    },
                    diySetValue: function (data) {
                        
                        var me = this
                        data = data || [];
                        if (data.length > 0) {
                            var url = mBomApiPath + 'api/eds/workingunits?page=1&start=0&limit=25&filter=' +
                                '[{"name":"includeIds","value":"[' + data.toString() + ']","type":"string"}]';
                            JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    me._grid.store.proxy.data = responseText.data.content;
                                    me._grid.store.load();
                                }
                            });
                        }
                    },
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getSubmitValue();
                        var arr = [];
                        for (var i = 0; i < data.length; i++) {
                            arr.push(data[i]._id);
                        }
                        return arr;
                    }
                }

            ]
        },
    });
});