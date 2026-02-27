/**
 * Created by nan on 2019/4/23.
 * 把符合指定工艺特征的工艺都归类为某一类型,分为FOIL,CUT,PRINT
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.workingunitandtechs.controller.Controller',
    'CGP.mmaterialprocess.lossrate.view.tech.TechCharacterTab',
])
Ext.onReady(function () {
    var workingUnitStore = Ext.create('CGP.mmaterialprocess.workingunit.store.WorkingUnitsStore');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('workingUnitAndTechs'),
        block: 'mmaterialprocess/workingunitandtechs',
        editPage: 'edit.html',
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.workingunitandtechs.store.WorkingUnitAndTechsStore', {
                autoLoad: true,
            }),
            frame: false,
            columnDefaults: {
                tdCls: 'vertical-middle',
                autoSizeColumn: true
            },

            hiddenButtons: ['delete', 'read', 'clear', 'sepQuery'],
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                }, {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 250,
                },
                {
                    text: i18n.getKey('workingUnit'),
                    dataIndex: 'workingUnit',
                    minWidth: 250,
                    xtype: 'componentcolumn',
                    renderer: function (value, mateData, record) {
                        mateData.tdAttr = 'data-qtip="查看工作单元"';
                        console.log(value);
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>' + value + '</a>',
                            listeners: {
                                render: function (display) {
                                    if (value) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            JSOpen({
                                                id: 'workingunitpage',
                                                url: path + 'partials/mmaterialprocess/workingunit/main.html?_id=' + value,
                                                title: i18n.getKey('workingUnitAndTechs'),
                                                refresh: true
                                            })
                                        });
                                    }
                                }
                            }
                        };
                    }
                },
                {
                    text: i18n.getKey('techCharacters'),
                    dataIndex: 'techCharacters',
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, mateData, record) {
                        mateData.tdAttr = 'data-qtip="查看工艺特征"';
                        console.log(value);
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>查看工艺特征</a>',
                            listeners: {
                                render: function (display) {
                                    if (value) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var win = Ext.create('Ext.window.Window', {
                                                modal: true,
                                                constrain: true,
                                                layout: 'fit',
                                                width: 900,
                                                height: 450,
                                                title: i18n.getKey('technology') + i18n.getKey('character'),
                                                listeners: {
                                                    afterrender: function () {
                                                        var win = this;
                                                        win.items.items[0].setValue({
                                                            techCharacters: value
                                                        });
                                                    }
                                                },
                                                items: [
                                                    {
                                                        xtype: 'techcharactertab',
                                                        readOnly: true,
                                                    }
                                                ]
                                            });
                                            win.show();
                                        });
                                    }
                                }
                            }
                        };
                    }
                }
            ]
        },
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id'
                }, {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    name: 'workingUnit',
                    itemId: 'workingUnit',
                    xtype: 'gridcombo',
                    fieldLabel: i18n.getKey('workingUnit'),
                    displayField: 'code',
                    valueField: '_id',
                    store: workingUnitStore,
                    editable: false,
                    matchFieldWidth: false,
                    gridCfg: {
                        height: 350,
                        width: 550,
                        viewConfig: {
                            enableTextSelection: true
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
                                renderer: function (v) {
                                    if (v) {
                                        return v.idReference;
                                    }
                                }
                            }
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: workingUnitStore,
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        }
                    },
                    filterCfg: {
                        height: 80,
                        layout: {
                            type: 'column',
                            columns: 2
                        },
                        fieldDefaults: {
                            labelAlign: 'right',
                            width: 250,
                            style: 'margin-right:20px; margin-top : 5px;',
                            labelWidth: 50
                        },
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
                        ]
                    },
                }
            ]
        }
    });
});

