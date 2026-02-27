Ext.define('CGP.mmaterialprocess.mbom.view.information.views.MaterialGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    itemId: 'materialGrid',
    data: null,//保存传入的分类节点记录
    initComponent: function () {
        var me = this;
        me.store = Ext.create('CGP.mmaterialprocess.mbom.store.MaterialList');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.gridCfg = {
            editAction: false,
            deleteAction: false,
            store: me.store,
            defaults: {
                width: 180

            },
            listeners: {
                beforeselect: function (selModel, record, index) {

                    if (record.get('state') == 'Ineffective') {
                        return true;
                    } else {
                        return false;
                    }
                }
            },
            tbar: [
                {
                    xtype: 'button',
                    text: i18n.getKey('batch') + i18n.getKey('移除') + i18n.getKey('material'),
                    iconCls: 'icon_batch',
                    handler: function () {
                        var grid = me.down('grid');
                        var treePanel = me.ownerCt.ownerCt.down('treepanel');
                        var materialIdArr = [];
                        var categoryRecords = treePanel.getSelectionModel().getSelection();
                        var categoryId = categoryRecords[0].getId();
                        var selects = grid.getSelectionModel().getSelection();
                        if (Ext.isEmpty(selects)) {
                            Ext.Msg.alert(i18n.getKey('prompt'), '请选择需要从该类目中移除的物料！');
                        } else {
                            Ext.Array.each(selects, function (item) {
                                materialIdArr.push(item.getId())
                            });
                            controller.deleteMaterialFormMaterialCategoly(materialIdArr, categoryId, grid.store, treePanel);
                        }
                    }
                }
            ],
            columns: [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    width: 30,
                    tdCls: 'vertical-middle',
                    sortable: false,
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actiondelete',
                            tooltip: i18n.getKey('remove'),
                            isDisabled: function (view, rowIndex, colIndex, item, record) {
                                return record.get('state') != 'Ineffective';
                            },
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var grid = view.ownerCt;
                                var treePanel = me.ownerCt.ownerCt.down('treepanel');
                                var selects = treePanel.getSelectionModel().getSelection();
                                var categoryId = selects[0].getId();
                                controller.deleteMaterialFormMaterialCategoly([record.getId()], categoryId, grid.store, treePanel);

                            }
                        }
                    ]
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
                                        var treePanel = me.ownerCt.ownerCt.down('treepanel');
                                        var id = record.getId();
                                        var isLeaf = record.get('isLeaf');
                                        var parentId = me.data.parentId;
                                        if(record.get('state')=='Ineffective'){
                                            JSOpen({
                                                id: 'mbom_material' + '_edit',
                                                url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + id + '&isLeaf=' + isLeaf + '&parentId=' + parentId + '&isOnly=true',
                                                title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                                refresh: true
                                            });
                                        }else{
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
                    sortable: false,
                    text: i18n.getKey('operation'),
                    width: 100,
                    autoSizeColumn: false,
                    tdCls: 'vertical-middle',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record, row, col, store, gridView) {
                        var id = record.getId();
                        var isLeaf = record.get('isLeaf');
                        var name = record.get('name');
                        var clazz = record.get('clazz');
                        var state = record.get('state');
                        console.log(state)
                        return {
                            xtype: 'toolbar',
                            layout: 'column',
                            style: 'padding:0',
                            width: '100%',
                            border: false,
                            items: [
                                Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.OptionsMenu', {
                                    width: '100%',
                                    MMId: id,
                                    name: name,
                                    isLeaf: isLeaf,
                                    itemId: 'options',
                                    clazz: clazz,
                                    state: state,
                                    isReadOnly:record.get('isReadOnly'),
                                    materialGrid: gridView.ownerCt.ownerCt
                                })
                            ]
                        }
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
                        var stateText = {"Effective": "正在使用","Ineffective": "未使用"};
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
                    text: i18n.getKey('type'),
                    dataIndex: 'type',
                    xtype: 'gridcolumn',
                    width: 80,
                    itemId: 'type',
                    sortable: false,
                    tdCls: 'vertical-middle',
                    renderer: function (value, metadata) {
                        var type;
                        if (value == 'MaterialSpu') {
                            type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                        } else if (value == 'MaterialType') {
                            type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                        }
                        return type;
                    }
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 180,
                    xtype: 'gridcolumn',
                    itemId: 'description',
                    tdCls: 'vertical-middle',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return i18n.getKey(value);
                    }
                }
            ]
        };
        me.filterCfg = {
            height: 100,
            header: false,
            defaults: {
                width: 280,
                isLike: false
            },
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    name: 'code',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('code'),
                    itemId: 'code'
                },
                {
                    name: 'clazz',
                    xtype: 'combo',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {name: 'MMT', value: 'com.qpp.qris.eds.domain.material.MMType'},
                            {
                                name: 'MMU', value: 'com.qpp.qris.eds.domain.material.MMU'
                            }
                        ]
                    }),
                    editable: false,
                    displayField: 'name',
                    valueField: 'value',
                    queryMode: 'local',
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'type'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                }
            ]
        };
        me.callParent(arguments);
    },
    refreshData: function (data) {
        var me = this;
        var store = me.down('grid').getStore();
        me.data = data;
        store.proxy.url = mBomApiPath + 'api/eds/categories/' + data.getId() + '/materials';
        console.log(data.searchMaterialId);
        me.filter.getComponent('id').setValue(data.searchMaterialId)
        me.ownerCt.setTitle("<font color=black>" + data.get('name') + "</font>" + '类目下所有物料');
        store.loadPage(1);

    },
    searchMaterial: function (materialId) {
        var me = this;
        var store = me.down('grid').getStore();
        store.proxy.url = store.proxy.url + '?_id=' + materialId;
        store.load();
    }
});
