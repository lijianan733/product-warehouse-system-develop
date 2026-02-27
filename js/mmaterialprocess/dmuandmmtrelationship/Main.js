/**
 * Created by nan on 2021/7/29
 * dmu 是一堆特征描述，一部分描述使用到的工序，一部分描述生成的mmu的Rtobject特征
 */
Ext.Loader.syncRequire([
    'CGP.common.field.MMaterialGridCombo'
])
Ext.onReady(function () {
    var DMUStore = Ext.create('CGP.mmaterialprocess.dmu.store.DMUStore');
    window.checkMMT = function (MMTId) {
        JSOpen({
            id: 'materialcatalologpage',
            url: path + 'partials/mmaterialprocess/mbom/material.html?materialId=' + MMTId,
            title: i18n.getKey('manufactureMaterial') + i18n.getKey('category'),
            refresh: true
        });
    }
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('DMU和MMT的关联'),
        block: 'mmaterialprocess/dmuandmmtrelationship',
        editPage: 'edit.html',
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.dmuandmmtrelationship.store.DMUAndMMTRelationshipModelStore', {}),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            columns: [
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                    width: 150
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                    width: 250
                },
                {
                    dataIndex: 'dmu',
                    text: i18n.getKey('DMU'),
                    width: 250,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看DMU"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>' + value + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        JSOpen({
                                            id: 'dmupage',
                                            url: path + 'partials/mmaterialprocess/dmu/main.html?_id=' + value,
                                            title: i18n.getKey('DMU'),
                                            refresh: true
                                        });
                                    });
                                }
                            }
                        };
                    }
                },
                {
                    dataIndex: 'relatedMMTs',
                    text: i18n.getKey('MMT'),
                    width: 250,
                    xtype: 'uxarraycolumnv2',
                    lineNumber: 6,
                    flex: 1,
                    renderer: function (value) {
                        return '<a href="#" title="查看物料" onclick="checkMMT(' + value + ')">' + value + '</a>'
                    }
                },
            ]
        },
        // 搜索框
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
                {
                    name: 'dmu',
                    fieldLabel: i18n.getKey('DMU'),
                    itemId: 'dmu',
                    xtype: 'gridcombo',
                    displayField: '_id',
                    valueField: '_id',
                    store: DMUStore,
                    matchFieldWidth: false,
                    editable: false,
                    valueType: 'id',
                    gridCfg: {
                        height: 300,
                        width: 650,
                        columns: [
                            {
                                xtype: 'rownumberer'
                            },
                            {
                                dataIndex: '_id',
                                text: i18n.getKey('id'),
                                width: 150,
                                xtype: 'componentcolumn',
                                renderer: function (value, metadata, record) {
                                    metadata.tdAttr = 'data-qtip="查看DMU"';
                                    return {
                                        xtype: 'displayfield',
                                        value: '<a href="#")>' + value + '</a>',
                                        listeners: {
                                            render: function (display) {
                                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                ela.on("click", function () {
                                                    JSOpen({
                                                        id: 'dmupage',
                                                        url: path + 'partials/mmaterialprocess/dmu/main.html?_id=' + value,
                                                        title: i18n.getKey('DMU'),
                                                        refresh: true
                                                    });
                                                });
                                            }
                                        }
                                    };
                                }
                            },
                            {
                                dataIndex: 'description',
                                text: i18n.getKey('description'),
                                width: 250
                            },
                            {
                                dataIndex: 'clazz',
                                text: i18n.getKey('type'),
                                width: 250,
                                flex: 1,
                                renderer: function (value, mateData, record) {
                                    var clazz = record.get('connector').clazz;
                                    var type = '';
                                    if (clazz == 'com.qpp.qris.eds.domain.dbom.material.DMUAndProcessConnector') {
                                        type = 'DMUAndProcessConnector';
                                    } else {
                                        type = 'DOrConnector';
                                    }
                                    return type;
                                }
                            },
                        ],
                        bbar: Ext.create('Ext.PagingToolbar', {
                            store: DMUStore,
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        })
                    },
                    filterCfg: {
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
                                itemId: '_id',
                                labelWidth: 40,
                                hideTrigger: true
                            },
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('description'),
                                name: 'description',
                                itemId: 'description',
                                labelWidth: 40
                            }
                        ]
                    },
                },
                {
                    xtype: 'mmaterialgridcombo',
                    name: 'relatedMMTs',
                    itemId: 'relatedMMTs',
                    fieldLabel: i18n.getKey('MMT'),
                    allowBlank: true,
                    isLike: false,
                    canChangeMaterialType: false,
                    defaultMaterialType: 'com.qpp.qris.eds.domain.material.MMType',
                    diyGetValue: function () {
                        if(this.getSubmitValue()[0]){
                            return '[' + this.getSubmitValue()[0] + ']';
                        }
                    }
                }
            ]
        }
    });
})
