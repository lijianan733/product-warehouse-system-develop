/**
 * Created by admin on 2020/9/16.
 */
Ext.define("CGP.compose.dssheettemplateconfig.view.PlaceHolderComposingV2", {
    extend: "Ext.ux.form.GridField",
    alias: 'widget.placeholder_composing_v2',
    requires: [
        'Ext.selection.CellModel',
        'CGP.compose.dssheettemplateconfig.view.PlaceHolderConfig'
    ],
    data: null,
    pageType: null,
    diySetValue: function (data) {
        var me = this;
        me.setSubmitValue(data)
    },
    diyGetValue: function () {
        var me = this;
        return me.getSubmitValue()
    },
    getDataSourceId: function () {
        const me = this,
            form = me.ownerCt,
            dataSourceIdComp = form.getComponent('dataSourceId'),
            value = dataSourceIdComp.getValue(),
            data = Object.values(value)[0];

        return data ? data['_id'] : '';
    },
    initComponent: function () {
        var me = this,
            gridStore = Ext.create("CGP.compose.dssheettemplateconfig.store.PlaceHolderConfig", {
                data: me.data
            }),
            composingElStore = Ext.create("CGP.compose.dssheettemplateconfig.store.ComposingElements", {
                storeId: 'composingElStore'
            }),
            controller = Ext.create('CGP.compose.dssheettemplateconfig.controller.Controller');

        me.gridConfig = Ext.Object.merge({
            renderTo: JSGetUUID(),
            plugins: [
                new Ext.grid.plugin.CellEditing({
                    clicksToEdit: 2
                })
            ],
            store: gridStore,
            minHeight: 150,
            maxHeight: 360,
            width: 900,
            columns: [
                {xtype: 'rownumberer'},
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    width: 60,
                    sortable: false,
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: 'Edit',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore(),
                                    record = store.getAt(rowIndex),
                                    dataSourceId = me.getDataSourceId()
                                controller.PlaceHolderV2Wind(me.pageType, dataSourceId, view, record, rowIndex);
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                store.removeAt(rowIndex);
                            }
                        }
                    ]
                },
                {
                    header: i18n.getKey('key'),
                    dataIndex: 'key',
                    width: 150,
                    sortable: false,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    header: i18n.getKey('contentTypeId'),
                    dataIndex: 'contentTypeId',
                    width: 150,
                    sortable: false,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    header: i18n.getKey('sortOrder'),
                    dataIndex: 'sortOrder',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {
                        xtype: 'numberfield',
                        allowBlank: false,
                        minValue: 1,
                        allowDecimals: false
                    }
                },
                {
                    header: i18n.getKey('contentSortOrder'),
                    dataIndex: 'contentSortOrder',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        var viewValue = value.toString();
                        metadata.tdAttr = 'data-qtip="' + viewValue + '"';

                        return viewValue;
                    },
                    editor: {
                        xtype: 'numberfield',
                        allowBlank: false,
                        minValue: 1,
                        allowDecimals: false
                    }
                },
                {
                    header: i18n.getKey('x'),
                    dataIndex: 'x',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {
                        xtype: 'numberfield',
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('y'),
                    dataIndex: 'y',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {
                        xtype: 'numberfield',
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('width'),
                    dataIndex: 'width',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {
                        xtype: 'numberfield',
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('height'),
                    dataIndex: 'height',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {
                        xtype: 'numberfield',
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('rotate'),
                    dataIndex: 'rotate',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {
                        xtype: 'numberfield',
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('positionInitialized'),
                    dataIndex: 'positionInitialized',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        return i18n.getKey(value);
                    },
                    editor: {
                        xtype: 'combo',
                        itemId: 'positionInitialized',
                        name: 'positionInitialized',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'displayName'],
                            data: [
                                {"value": "true", "displayName": i18n.getKey('true')},
                                {"value": "false", "displayName": i18n.getKey('false')}
                            ]
                        }),
                        queryMode: 'local',
                        displayField: 'displayName',
                        valueField: 'value',
                        value: 'false',
                        editable: false,
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('isSignature'),
                    dataIndex: 'isSignature',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        return i18n.getKey(value);
                    },
                    editor: {
                        xtype: 'combo',
                        itemId: 'isSignature',
                        name: 'isSignature',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'displayName'],
                            data: [
                                {"value": "true", "displayName": i18n.getKey('true')},
                                {"value": "false", "displayName": i18n.getKey('false')}
                            ]
                        }),
                        queryMode: 'local',
                        displayField: 'displayName',
                        valueField: 'value',
                        value: 'false',
                        editable: false,
                        allowBlank: false
                    }
                }
            ],
            bbar: Ext.create('Ext.PagingToolbar', {
                store: gridStore,
                disabledCls: 'x-tbar-loading',
                displayInfo: true, // 是否 ? 示， 分 ? 信息
                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                //emptyMsg: i18n.getKey('noData'),
                listeners: {//去掉刷新按钮
                    afterlayout: function (comp) {
                        if (comp.rendered && comp.getComponent("refresh")) {
                            comp.getComponent("refresh").hide();
                        }
                    }
                }
            }),
            tbar: [
                {
                    text: i18n.getKey('add'),
                    itemId: 'add',
                    iconCls: 'icon_add',
                    handler: function (el) {
                        var grid = el.ownerCt.ownerCt,
                            dataSourceId = me.getDataSourceId()

                        controller.PlaceHolderV2Wind(me.pageType, dataSourceId, grid, null);
                    }
                }
            ]
        }, me.gridConfig);
        me.callParent(arguments);
    }
})