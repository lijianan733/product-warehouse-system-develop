/**
 * Created by nan on 2019/4/23.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.umuinstance.model.UCompleteBomItem',
    'CGP.mmaterialprocess.umu.store.UMUStore'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.umuinstance.controller.Controller');
    var UMUStore = Ext.create('CGP.mmaterialprocess.umu.store.UMUStore');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('umuinstance'),
        block: 'mmaterialprocess/umuinstance',
        editPage: 'edit.html',
        tbarCfg: {
            disabledButtons: ['create', 'delete'],
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: "umuinstance_edit",
                        url: path + 'partials/mmaterialprocess/umuinstance/edit.html',
                        title: i18n.getKey('create') + i18n.getKey('UMUInstance'),
                        refresh: true
                    });
                }
            }

        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.umuinstance.store.UMUInstanceStore', {}),
            frame: false,
            editActionConfig: {
                iconCls: 'icon_query',
                tooltip: i18n.getKey('check'),
            },
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            editAction: true,//是否启用edit的按钮
            deleteAction: false,//是否启用delete的按钮
            editActionHandler: function (grid, rowIndex, colIndex, a, b, record) {//编辑按钮的映射
                JSOpen({
                    id: "umuinstance_edit",
                    url: path + 'partials/mmaterialprocess/umuinstance/edit.html?id=' + record.get('_id'),
                    title: i18n.getKey('check') + i18n.getKey('UMUInstance') + '(' + record.get('_id') + ')',
                    refresh: true
                });
            },
            columns: [
                {
                    text: i18n.getKey('operation'),
                    sortable: false,
                    itemId: 'operation',
                    minWidth: 105,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        return {
                            xtype: 'toolbar',
                            layout: 'column',
                            style: 'padding:0',
                            items: [{
                                text: i18n.getKey('options'),
                                width: '100%',
                                flex: 1,
                                menu: {
                                    xtype: 'menu',
                                    items: [{
                                        text: i18n.getKey('check') + i18n.getKey('Bom结构'),
                                        handler: function () {
                                            JSOpen({
                                                id: "umuinstancebomtreepage",
                                                url: path + 'partials/mmaterialprocess/umuinstance/bomtree.html?UMUInstanceId=' + record.get('_id') + '&name=' + record.get('description') + '&clazz=' + record.get('clazz'),
                                                title: i18n.getKey('check') + i18n.getKey('UMUInstanceBomTree'),
                                                refresh: true
                                            });
                                        }
                                    }]
                                }
                            }]
                        };
                    }
                },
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
                    text: i18n.getKey('UMU'),
                    dataIndex: 'umu',
                    width: 300,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看UMU"';
                        var arr = value ? [value] : record.get('umus');
                        return {
                            xtype: 'key_value_display_view',
                            width: '100%',
                            rowCount: 15,
                            colCount: 2,
                            itemSelector: 'a',//item的标识选择器
                            initData: arr.map(function (item) {
                                return {
                                    value: item.idReference,
                                    display: item.idReference
                                };
                            }),
                            listeners: {
                                itemclick: function (view, record) {
                                    JSOpen({
                                        id: 'umupage' + JSGetUUID(),
                                        url: path + "partials/mmaterialprocess/umu/main.html?_id=" + record.get('value'),
                                        title: i18n.getKey('check') + i18n.getKey('UMU'),
                                        refresh: true
                                    });
                                }
                            },
                            getDisplayName: function (data) {
                                var field = Ext.widget('component', {
                                    html: '<a href="#" style="color: blue;">' + data.value + '</a>',
                                });
                                //使用这个方式创建组件，无法设置事件监听
                                var str = Ext.DomHelper.generateMarkup(field.getRenderTree(), []);
                                return '<td style="vertical-align: baseline;">' + str.join('') + '</td>';
                            }
                        };
                    }
                },
                {
                    text: i18n.getKey('isComponent'),
                    dataIndex: 'isComponent2',
                    itemId: 'isComponent2',
                    width: 120
                },
                {
                    text: i18n.getKey('barCode'),
                    dataIndex: 'barCode',
                    itemId: 'barCode',
                    width: 200
                },
                {
                    text: i18n.getKey('BomItems'),
                    dataIndex: 'childItems',
                    itemId: 'childItems',
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (!Ext.Object.isEmpty(value)) {
                            metadata.tdAttr = 'data-qtip="' + i18n.getKey('check') + i18n.getKey('BomItems') + '"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>' + i18n.getKey('check') + i18n.getKey('BomItems') + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            Ext.create('Ext.window.Window', {
                                                modal: true,
                                                constrain: true,
                                                layout: 'fit',
                                                title: i18n.getKey('BomItems'),
                                                items: [
                                                    Ext.create('CGP.mmaterialprocess.umuinstance.view.BomItemGrid', {
                                                        isReadOnly: true,
                                                        width: 900,
                                                        height: 500,
                                                        header: false,
                                                        autoScroll: true,
                                                        title: i18n.getKey('bomItem'),
                                                        itemId: 'checkBomItem',
                                                        value: value
                                                    })
                                                ]
                                            }).show();
                                        })

                                    }
                                }
                            };
                        } else {
                            return null;
                        }
                    }
                }]
        },
        // 搜索框
        filterCfg: {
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
                    id: 'name',
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    name: 'umu.idReference',
                    itemId: 'UMU',
                    xtype: 'gridcombo',
                    fieldLabel: i18n.getKey('UMU'),
                    displayField: 'name',
                    valueField: '_id',
                    store: UMUStore,
                    multiSelect: false,
                    isLike: false,
                    editable: false,
                    matchFieldWidth: false,
                    defaultListConfig: {
                        emptyText: '',
                        loadingText: 'Loading...',
                        loadingHeight: 70,
                        minWidth: 70,
                        maxHeight: 350,
                        shadow: 'sides'
                    },
                    gridCfg: {
                        store: UMUStore,
                        height: 300,
                        width: 550,
                        tbar: {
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
                                    labelWidth: 40
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('name'),
                                    name: 'name',
                                    labelWidth: 40
                                },
                                '->',
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('search'),
                                    handler: controller.searchTech,
                                    width: 80
                                },
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('clear'),
                                    handler: controller.clearParams,
                                    width: 80
                                }
                            ]
                        },
                        columns: [
                            {
                                xtype: 'rownumberer',
                                width: 40
                            },
                            {
                                text: i18n.getKey('id'),
                                width: 80,
                                tdCls: 'vertical-middle',
                                dataIndex: '_id'
                            },
                            {
                                text: i18n.getKey('name'),
                                flex: 1,
                                tdCls: 'vertical-middle',
                                dataIndex: 'name'
                            }
                        ],
                        bbar: Ext.create('Ext.PagingToolbar', {
                            store: UMUStore,
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        })
                    }
                }
            ]
        }
    });
})

