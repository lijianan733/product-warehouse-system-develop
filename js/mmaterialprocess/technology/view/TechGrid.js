/**
 * Created by nan on 2019/11/12.
 */
Ext.define('CGP.mmaterialprocess.technology.view.TechGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    itemId: 'techGrid',
    initComponent: function () {
        var me = this;
        me.store = Ext.create('CGP.mmaterialprocess.technology.store.Technology');
        var techTypeStore2 = Ext.create('CGP.mmaterialprocess.technology.store.Technology')
        var _id = JSGetQueryString('_id');
        var controller = Ext.create('CGP.mmaterialprocess.technology.controller.Controller');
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
                    text: i18n.getKey('add') + i18n.getKey('technology'),
                    iconCls: 'icon_create',
                    menu: {
                        items: [
                            {
                                text: i18n.getKey('add') + 'Tech类型' + i18n.getKey('technology'),
                                handler: function (btn) {
                                    var technologyType = 'com.qpp.qris.eds.domain.tech.Tech';
                                    JSOpen({
                                        id: 'tech' + '_edit',
                                        url: path + "partials/mmaterialprocess/technology/edit.html?technologyType=" + technologyType,
                                        title: i18n.getKey('create') + 'Tech类型' + i18n.getKey('technology'),
                                        refresh: true
                                    });
                                }
                            },
                            {
                                text: i18n.getKey('add') + 'TechType类型' + i18n.getKey('technology'),
                                handler: function () {
                                    var technologyType = 'com.qpp.qris.eds.domain.tech.TechType';
                                    JSOpen({
                                        id: 'tech' + '_edit',
                                        url: path + "partials/mmaterialprocess/technology/edit.html?technologyType=" + technologyType,
                                        title: i18n.getKey('create') + 'TechType类型' + i18n.getKey('technology'),
                                        refresh: true
                                    });
                                }
                            },
                            /*已废弃
                                                        {
                                                            text: i18n.getKey('add') + 'TechRouting类型' + i18n.getKey('technology'),
                                                            handler: function () {
                                                                var technologyType = 'com.qpp.qris.eds.domain.tech.TechRouting';
                                                                JSOpen({
                                                                    id: 'tech' + '_edit',
                                                                    url: path + "partials/mmaterialprocess/technology/edit.html?technologyType=" + technologyType,
                                                                    title: i18n.getKey('create') + 'TechRouting类型' + i18n.getKey('technology'),
                                                                    refresh: true
                                                                });
                                                            }
                                                        }
                            */
                        ]
                    }
                }
            ],
            columns: [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    width: 60,
                    sortable: false,
                    tdCls: 'vertical-middle',
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: i18n.getKey('check') + i18n.getKey('materialInfo'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var id = record.getId();
                                JSOpen({
                                    id: 'tech' + '_edit',
                                    url: path + "partials/mmaterialprocess/technology/edit.html?techId=" + id + '&isOnly=' + true,
                                    title: i18n.getKey('technology') + i18n.getKey('info') + '(' + i18n.getKey('id') + ':' + id + ')',
                                    refresh: true
                                });
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actiondelete',
                            tooltip: i18n.getKey('remove'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var store = view.getStore();
                                controller.deleteTechnology(record.getId(), store);
                            }
                        }
                    ]
                },
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    width: 180,
                    tdCls: 'vertical-middle',
                    itemId: 'id',
                    sortable: true
                }, {
                    text: i18n.getKey('operation'),
                    sortable: false,
                    itemId: 'operation',
                    minWidth: 105,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        var techId = record.getId();
                        var techType = record.get('clazz');
                        return {
                            xtype: 'toolbar',
                            layout: 'column',
                            style: 'padding:0',
                            items: [
                                {
                                    text: i18n.getKey('options'),
                                    width: '100%',
                                    flex: 1,
                                    menu: {
                                        xtype: 'menu',
                                        items: [
                                            {
                                                text: i18n.getKey('techBlock'),
                                                handler: function () {
                                                    JSOpen({
                                                        id: 'techBlock',
                                                        url: path + 'partials/mmaterialprocess/technology/view/techblock.html?techId=' + techId + '&techType=' + techType,
                                                        title: i18n.getKey('manager') + i18n.getKey('techBlock'),
                                                        refresh: true
                                                    });
                                                }
                                            }
                                        ]
                                    }
                                }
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
                    width: 350,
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
            height: 150,
            defaults: {
                width: 280,
                isLike: false
            },
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id',
                    allowReset: true,
                    value: _id || null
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
                    itemId: 'code',
                    value: JSGetQueryString('code')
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
                },
                {
                    name: 'category.idReference',
                    xtype: 'textfield',
                    hidden: true,
                    itemId: 'category'
                },
                {
                    xtype: 'gridcombo',
                    multiSelect: false,
                    displayField: '_id',
                    valueField: '_id',
                    store: techTypeStore2,
                    editable: false,
                    name: 'techType.idReference',
                    itemId: 'techType',
                    matchFieldWidth: false,
                    fieldLabel: i18n.getKey('techType'),
                    gridCfg: {
                        width: 650,
                        height: 450,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                width: 80,
                                dataIndex: '_id'
                            },
                            {
                                text: i18n.getKey('code'),
                                width: 80,
                                dataIndex: 'code'
                            },
                            {
                                text: i18n.getKey('name'),
                                width: 200,
                                dataIndex: 'name'
                            }, {
                                text: i18n.getKey('type'),
                                dataIndex: 'clazz',
                                itemId: 'clazz',
                                flex: 1,
                                sortable: true,
                                renderer: function (value, mateData, record) {
                                    return value.split('.').pop();
                                }
                            }
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: techTypeStore2,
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
                            margin: 5,
                            labelWidth: 50
                        },
                        items: [
                            {
                                name: '_id',
                                xtype: 'textfield',
                                isLike: false,
                                fieldLabel: i18n.getKey('id'),
                                itemId: 'id',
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
                                hidden: true,
                                isLike: false,
                                value: 'com.qpp.qris.eds.domain.tech.TechType',
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['name', 'value'],
                                    data: [
                                        {
                                            name: 'tech',
                                            value: 'com.qpp.qris.eds.domain.tech.Tech'
                                        },
                                        {
                                            name: 'techType',
                                            value: 'com.qpp.qris.eds.domain.tech.TechType'
                                        },
                                        {
                                            name: 'techRouting',
                                            value: 'com.qpp.qris.eds.domain.tech.TechRouting'
                                        }
                                    ]
                                }),
                                editable: false,
                                displayField: 'name',
                                valueField: 'value',
                                fieldLabel: i18n.getKey('type'),
                                itemId: 'type'
                            },
                        ]
                    }
                }
            ]
        };
        me.callParent(arguments);
    },
    refreshData: function (data) {
        var me = this;
        var store = me.down('grid').getStore();
        me.filter.getComponent('category').setValue(data.getId());
        me.data = data;
        store.proxy.extraParams = {
            filter: Ext.JSON.encode([
                {
                    name: 'category.idReference',
                    type: 'string',
                    value: data.getId()
                }
            ])
        };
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
})
