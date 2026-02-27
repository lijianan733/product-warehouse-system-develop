/**
 * Created by nan on 2021/7/27
 *
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.dmuandmmtrelationship.model.DMUAndMMTRelationshipModel',
    'CGP.mmaterialprocess.dmu.store.DMUStore',
    'CGP.mmaterialprocess.mbom.store.MMaterial'
])
Ext.onReady(function () {
    var DMUStore = Ext.create('CGP.mmaterialprocess.dmu.store.DMUStore');

    var MMTStore = Ext.create('Ext.data.Store', {
        model: 'CGP.mmaterialprocess.mbom.model.Material',
        proxy: {
            type: 'pagingmemory'
        },
        data: []
    });
    var page = Ext.widget('uxeditpage', {
        block: 'mmaterialprocess/dmu',
        i18nblock: i18n.getKey('DMU'),
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        formCfg: {
            remoteCfg: false,
            layout: 'vbox',
            useForEach: true,
            isValidForItems: true,
            model: 'CGP.mmaterialprocess.dmuandmmtrelationship.model.DMUAndMMTRelationshipModel',
            items: [
                {
                    name: 'description',
                    xtype: 'textarea',
                    allowBlank: false,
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
                    allowBlank: false,
                    gridCfg: {
                        height: 300,
                        width: 650,
                        columns: [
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
                    diySetValue: function (data) {
                        var me = this;
                        me.setInitialValue([data]);
                    }
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'relatedMMTs',
                    itemId: 'relatedMMTs',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('MMT'),
                    width: 850,
                    autoScroll: true,
                    maxHeight: 350,
                    minHeight: 100,
                    winTitle: i18n.getKey('MMT'),
                    dataWindowCfg: {
                        width: 950
                    },
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                autoLoad: true,
                                clazz: 'CGP.mmaterialprocess.mbom.store.MMaterial',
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
                                }, {
                                    name: 'clazz',
                                    xtype: 'textfield',
                                    itemId: 'clazz',
                                    hidden: true,
                                    isLike: false,
                                    value: 'com.qpp.qris.eds.domain.material.MMType',
                                }
                            ]
                        }
                    },
                    gridConfig: {
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: MMTStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: MMTStore,
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        },
                        columns: [
                            {
                                xtype: 'rownumberer',
                                tdCls: "vertical-middle"
                            },
                            {
                                text: i18n.getKey('id'),
                                dataIndex: '_id',
                                tdCls: 'vertical-middle',
                                xtype: 'componentcolumn',
                                width: 80,
                                itemId: 'id',
                                sortable: true,
                                renderer: function (value, metadata, record) {
                                    metadata.tdAttr = 'data-qtip="查看物料"';
                                    return {
                                        xtype: 'displayfield',
                                        value: '<a href="#")>' + value + '</a>',
                                        listeners: {
                                            render: function (display) {
                                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                ela.on("click", function () {
                                                    var id = record.getId();
                                                    var isLeaf = record.get('isLeaf');
                                                    var parentId = null;
                                                    if (record.get('state') == 'Ineffective') {
                                                        JSOpen({
                                                            id: 'mbom_material' + '_edit',
                                                            url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + id + '&isLeaf=' + isLeaf + '&parentId=' + parentId + '&isOnly=true',
                                                            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                                            refresh: true
                                                        });
                                                    } else {
                                                        JSOpen({
                                                            id: 'mbom_material' + '_edit',
                                                            url: path + "partials/mmaterialprocess/mbom/editreadonly.html?materialId=" + id + '&isLeaf=' + isLeaf + '&parentId=' + parentId + '&isOnly=true',
                                                            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                                            refresh: true
                                                        });
                                                    }
                                                });
                                            }
                                        }
                                    };
                                }
                            },
                            {
                                text: i18n.getKey('name'),
                                dataIndex: 'name',
                                width: 180,
                                xtype: 'gridcolumn',
                                itemId: 'name',
                                tdCls: 'vertical-middle',
                                sortable: true,
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return value;
                                }
                            },
                            {
                                text: i18n.getKey('unit'),
                                dataIndex: 'unit',
                                width: 80,
                                xtype: 'gridcolumn',
                                tdCls: 'vertical-middle',
                                itemId: 'unit',
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return value;
                                }
                            },
                            {
                                text: i18n.getKey('status'),
                                dataIndex: 'state',
                                width: 80,
                                xtype: 'gridcolumn',
                                tdCls: 'vertical-middle',
                                itemId: 'state',
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    var stateText = {"Effective": "正在使用", "Ineffective": "未使用"};
                                    return stateText[value];
                                }
                            },
                            {
                                text: i18n.getKey('isVirtual'),
                                dataIndex: 'isVirtual',
                                width: 80,
                                xtype: 'gridcolumn',
                                tdCls: 'vertical-middle',
                                itemId: 'isVirtual',
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return i18n.getKey(value);
                                }
                            },
                            {
                                text: i18n.getKey('description'),
                                dataIndex: 'description',
                                width: 180,
                                flex: 1,
                                xtype: 'gridcolumn',
                                itemId: 'description',
                                tdCls: 'vertical-middle',
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return i18n.getKey(value);
                                }
                            }
                        ]
                    },
                    diySetValue: function (data) {
                        
                        var me = this;
                        var url = mBomApiPath + 'api/eds/materials?page=1&start=0&limit=25&filter=' +
                            '[{"name":"clazz","value":"com.qpp.qris.eds.domain.material.MMType","type":"string"},' +
                            '{"name":"includeIds","value":"[' + data.toString() + ']","type":"string"}]';
                        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                me._grid.store.proxy.data = responseText.data.content;
                                me._grid.store.load();
                            }
                        });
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
                },
            ]
        },
    })
})

