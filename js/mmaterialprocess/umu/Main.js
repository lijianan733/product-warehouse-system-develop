/**
 * Created by nan on 2019/4/23.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.umu.model.UCompleteBomItem'
])

Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.umu.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('UMU'),
        block: 'mmaterialprocess/umu',
        editPage: 'edit.html',
        tbarCfg: {
            disabledButtons: ['create', 'delete'],
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: "UMU_edit",
                        url: path + 'partials/mmaterialprocess/umu/edit.html',
                        title: i18n.getKey('create') + i18n.getKey('UMU'),
                        refresh: true
                    });
                }
            }
        },

        gridCfg: {
            disabledButtons: ['create', 'delete'],
            store: Ext.create('CGP.mmaterialprocess.umu.store.UMUStore', {}),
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
                    id: "UMU_edit",
                    url: path + 'partials/mmaterialprocess/umu/edit.html?id=' + record.get('_id'),
                    title: i18n.getKey('check') + i18n.getKey('UMU') + '(' + record.get('_id') + ')',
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
                                        text: i18n.getKey('check') + i18n.getKey('bom结构'),
                                        handler: function () {
                                            JSOpen({
                                                id: "umubomtreepage" + JSGetUUID(),
                                                url: path + 'partials/mmaterialprocess/umu/bomtree.html?UMUId=' + record.get('_id') + '&name=' + record.get('name') + '&clazz=' + record.get('clazz'),
                                                title: i18n.getKey('check') + i18n.getKey('UMUBomTree'),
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
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    itemId: 'name',
                    width: 200
                },
                {
                    text: i18n.getKey('MMU'),
                    dataIndex: 'mmu',
                    itemId: 100,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看mmu"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>' + value.idReference + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        var MMDetail = controller.getMMDetail(value['idReference']);
                                        if (MMDetail.state == 'Effective') {
                                            JSOpen({
                                                id: 'mbom_material' + '_edit',
                                                url: path + "partials/mmaterialprocess/mbom/editreadonly.html?materialId=" + value['idReference'] + '&isOnly=true',
                                                title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + value['idReference'] + ')',
                                                refresh: true
                                            });
                                        } else {
                                            JSOpen({
                                                id: 'mbom_material' + '_edit',
                                                url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + value['idReference'] + '&isOnly=true',
                                                title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + value['idReference'] + ')',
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
                    text: i18n.getKey('itemsCount'),
                    dataIndex: 'itemsCount',
                    itemId: 'itemsCount'
                },
                {
                    text: i18n.getKey('content'),
                    dataIndex: 'content',
                    itemId: 'content',
                    width: 175,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value) {
                            metadata.tdAttr = 'data-qtip="' + i18n.getKey('content') + '"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>' + i18n.getKey('check') + i18n.getKey('content') + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            Ext.create('Ext.window.Window', {
                                                modal: true,
                                                constrain: true,
                                                layout: 'fit',
                                                title: i18n.getKey('content'),
                                                items: [{
                                                    xtype: 'grid',
                                                    autoScroll: true,
                                                    width: 500,
                                                    height: 250,
                                                    store: Ext.create('Ext.data.Store', {
                                                        autoSync: true,
                                                        fields: [
                                                            {name: 'md5', type: 'string'},
                                                            {name: 'name', type: 'string'}
                                                        ],
                                                        data: value
                                                    }),
                                                    columns: [
                                                        {
                                                            xtype: 'rownumberer',
                                                            tdCls: 'vertical-middle'
                                                        },
                                                        {
                                                            text: i18n.getKey('name'),
                                                            dataIndex: 'name',
                                                            tdCls: 'vertical-middle',
                                                            flex: 1
                                                        },
                                                        {
                                                            text: i18n.getKey('md5'),
                                                            dataIndex: 'md5',
                                                            tdCls: 'vertical-middle',
                                                            flex: 1
                                                        }
                                                    ]
                                                }]
                                            }).show();
                                        })
                                    }
                                }
                            };
                        } else {
                            return null;
                        }
                    }
                }, {
                    text: i18n.getKey('BomItems'),
                    dataIndex: 'childItems',
                    itemId: 'childItems',
                    width: 150,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value && value.length > 0) {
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
                                                    Ext.create('CGP.mmaterialprocess.umu.view.BomItemGrid', {
                                                        isReadOnly: true,
                                                        width: 1000,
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
                }, {
                    text: i18n.getKey('itemInfos'),
                    dataIndex: 'itemInfos',
                    itemId: 'itemInfos',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (value) {
                            metadata.tdAttr = 'data-qtip="' + i18n.getKey('itemInfos') + '"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>' + i18n.getKey('check') + i18n.getKey('itemInfos') + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            Ext.create('Ext.window.Window', {
                                                modal: true,
                                                constrain: true,
                                                layout: 'fit',
                                                title: i18n.getKey('itemInfos'),
                                                items: [{
                                                    xtype: 'grid',
                                                    autoScroll: true,
                                                    width: 500,
                                                    height: 250,
                                                    store: Ext.create('Ext.data.Store', {
                                                        autoSync: true,
                                                        fields: [
                                                            {name: 'md5', type: 'string'},
                                                            {name: 'id', type: 'string'},
                                                            {
                                                                name: 'itemIndex',
                                                                type: 'string'
                                                            }
                                                        ],
                                                        data: value
                                                    }),
                                                    columns: [
                                                        {
                                                            xtype: 'rownumberer',
                                                            tdCls: 'vertical-middle'
                                                        },
                                                        {
                                                            text: i18n.getKey('id'),
                                                            dataIndex: 'id',
                                                            tdCls: 'vertical-middle',
                                                            flex: 1
                                                        }, {
                                                            text: i18n.getKey('itemIndex'),
                                                            dataIndex: 'itemIndex',
                                                            tdCls: 'vertical-middle',
                                                            flex: 1
                                                        },
                                                        {
                                                            text: i18n.getKey('md5'),
                                                            dataIndex: 'md5',
                                                            tdCls: 'vertical-middle',
                                                            flex: 1
                                                        }
                                                    ]
                                                }]
                                            }).show();
                                        })

                                    }
                                }
                            };
                        } else {
                            return null;
                        }
                    }
                }, {
                    dataIndex: 'thumbnail',
                    text: i18n.getKey('thumbnail'),
                    xtype: 'componentcolumn',
                    minWidth: 250,
                    flex: 1,
                    renderer: function (value, metadata, record) {
                        if (Ext.isEmpty(value)) {
                            return '';
                        } else {
                            metadata.tdAttr = 'data-qtip="查看图片"';
                            return {
                                xtype: 'displayfield',
                                value: '<div style="white-space:normal;word-wrap:break-word; overflow:hidden;"> <a href="#")>' + value + '</a></div>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var win = Ext.create('Ext.window.Window', {
                                                title: i18n.getKey('preview'),
                                                modal: true,
                                                constrain: true,
                                                layout: 'fit',
                                                items: []
                                            });
                                            var image = Ext.widget('imagecomponent', {
                                                listeners: {
                                                    afterrender: function (image) {
                                                        image.el.dom.onload = function (image) {
                                                            win.setWidth(image.width);
                                                            win.setHeight(image.height);
                                                        }
                                                        image.setSrc(value);
                                                    }
                                                }
                                            });
                                            win.add(image);
                                            win.show();
                                        })
                                    }
                                }
                            };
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
                    name: 'mmu.idReference',
                    xtype: 'uxtreecombohaspaging',
                    fieldLabel: i18n.getKey('MMU'),
                    itemId: 'mmu',
                    store: Ext.create('CGP.mmaterialprocess.mbom.store.Material'),
                    displayField: 'name',
                    valueField: '_id',
                    width: 350,
                    isLike: false,
                    treeWidth: 450,
                    selType: 'rowmodel',
                    editable: false,
                    extraColumn: [
                        {
                            text: i18n.getKey('type'),
                            flex: 1,
                            dataIndex: 'type',
                            renderer: function (value) {
                                var type;
                                if (value == 'MaterialSpu') {
                                    type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                                } else if (value == 'MaterialType') {
                                    type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                                }
                                return type;
                            }

                        }
                    ],
                    rootVisible: false,
                    selectChildren: false,
                    canSelectFolders: true,
                    multiselect: false,
                    listeners: {
                        //展开时显示选中状态
                        expand: function (field) {
                            var recursiveRecords = [];

                            function recursivePush(node, setIds) {
                                addRecRecord(node);
                                node.eachChild(function (nodesingle) {
                                    if (nodesingle.hasChildNodes() == true) {
                                        recursivePush(nodesingle, setIds);
                                    } else {
                                        addRecRecord(nodesingle);
                                    }
                                });
                            };

                            function addRecRecord(record) {
                                for (var i = 0, j = recursiveRecords.length; i < j; i++) {
                                    var item = recursiveRecords[i];
                                    if (item) {
                                        if (item.getId() == record.getId()) return;
                                    }
                                }
                                if (record.getId() <= 0) return;
                                recursiveRecords.push(record);
                            };
                            var node = field.tree.getRootNode();
                            recursivePush(node, false);
                            Ext.each(recursiveRecords, function (record) {
                                var id = record.get(field.valueField);
                                if (field.getValue() == id && !Ext.isEmpty(field.getValue())) {
                                    field.tree.getSelectionModel().select(record);
                                }
                            });
                        },
                        afterrender: function (comp) {
                            //comp.tree.expandAll();
                        }
                    }
                }
            ]
        }
    });
})

