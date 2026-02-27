Ext.define('CGP.mmaterialprocess.technologycategory.view.TechGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    itemId: 'techGrid',
    initComponent: function () {
        var me = this;
        me.store = Ext.create('CGP.mmaterialprocess.technologycategory.store.Technology');
        var controller = Ext.create('CGP.mmaterialprocess.technologycategory.controller.Controller');
        me.gridCfg = {
            editAction: false,
            deleteAction: false,
            store: me.store,
            viewConfig: {
                enableTextSelection: true
            },
            defaults: {
                width: 180
            },
            tbar: [
                {
                    xtype: 'button',
                    text: i18n.getKey('batch') + i18n.getKey('移除') + i18n.getKey('catalog'),
                    iconCls: 'icon_batch',
                    handler: function () {
                        var grid = me.down('grid');
                        var treePanel = me.ownerCt.ownerCt.down('treepanel');
                        var techCategory = treePanel.getSelectionModel().getSelection()[0];
                        var techArrIds = [];
                        var selects = grid.getSelectionModel().getSelection();
                        Ext.Array.each(selects, function (item) {
                            techArrIds.push(item.getId())
                        });
                        if (Ext.isEmpty(selects)) {
                            Ext.Msg.alert(i18n.getKey('prompt'), '请选择需要移除的Tech！');
                        } else {
                            controller.deleteTechnologyFormTechnologyCategory(techCategory.getId(), techArrIds, grid.store);
                        }
                    }
                }
            ],
            columns: [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    width: 30,
                    sortable: false,
                    tdCls: 'vertical-middle',
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actiondelete',
                            tooltip: i18n.getKey('remove'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var store = view.getStore();
                                var treePanel = me.ownerCt.ownerCt.down('treepanel');
                                var techCategory = treePanel.getSelectionModel().getSelection()[0];
                                controller.deleteTechnologyFormTechnologyCategory(techCategory.getId(), [record.getId()], store);
                            }
                        }
                    ]
                },
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'componentcolumn',
                    width: 180,
                    tdCls: 'vertical-middle',
                    itemId: 'id',
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看工艺"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>' + value + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        JSOpen({
                                            id: 'technologypage',
                                            url: path + "partials/mmaterialprocess/technology/main.html?_id=" + value,
                                            title: i18n.getKey('technology'),
                                            refresh: true
                                        });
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
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    width: 180,
                    xtype: 'gridcolumn',
                    itemId: 'code',
                    sortable: true,
                    tdCls: 'vertical-middle',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 400,
                    xtype: 'gridcolumn',
                    itemId: 'description',
                    sortable: true,
                    tdCls: 'vertical-middle',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('type'),
                    dataIndex: 'clazz',
                    xtype: 'gridcolumn',
                    flex: 1,
                    tdCls: 'vertical-middle',
                    itemId: 'type',
                    sortable: false,
                    renderer: function (value, metadata) {
                        var resultValue = value.split('.').pop();
                        return '<div style="color: green">' + i18n.getKey(resultValue) + '</div>';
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
                            {name: 'tech', value: 'com.qpp.qris.eds.domain.tech.Tech'},
                            {
                                name: 'techType', value: 'com.qpp.qris.eds.domain.tech.TechType'
                            },
                            {
                                name: 'techRouting', value: 'com.qpp.qris.eds.domain.tech.TechRouting'
                            }
                        ]
                    }),
                    editable: false,
                    displayField: 'name',
                    valueField: 'value',
                    queryMode: 'local',
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'type'
                }
            ]
        };
        me.callParent(arguments);
    },
    refreshData: function (data) {
        var me = this;
        console.log('asdf')
        var store = me.down('grid').getStore();
        me.data = data;
        store.proxy.url = mBomApiPath + 'api/eds/categories/' + data.getId() + '/techs';
        if (data.searchMaterialId) {
            me.filter.getComponent('id').setValue(data.searchMaterialId)
        } else {
            me.filter.getComponent('id').setValue(null)
        }
        me.ownerCt.setTitle("<font color=black>" + data.get('name') + "</font>" + '类目下所有工艺');
        store.loadPage(1);

    },
    searchMaterial: function (materialId) {
        var me = this;
        var store = me.down('grid').getStore();
        store.proxy.url = store.proxy.url + '?_id=' + materialId;
        store.load();
    }
});
