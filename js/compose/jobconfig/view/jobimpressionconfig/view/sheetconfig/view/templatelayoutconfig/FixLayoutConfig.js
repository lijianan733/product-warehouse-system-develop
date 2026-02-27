/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.FixLayoutConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side'
    },
    width: "100%",
    border: false,
    //bodyStyle:'overflow-x:visible;overflow-y:auto;',
    data: null,
    getIsValueStyle: function (value) {
        const valueGather = {
                true: {
                    color: 'green',
                    text: '是'
                },
                false: {
                    color: 'red',
                    text: '否'
                }
            },
            {color, text} = valueGather[value];
        return JSCreateFont(color, true, text);
    },
    initComponent: function () {
        var me = this;
        var gridStore = Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.PlaceHolderConfig", {
            data: me.data || []
        });
        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.Controller');
        me.items = [
            {
                xtype: 'gridfieldextendcontainer',
                name: 'placeHolders',
                labelAlign: 'top',
                margin: '0px 0px 0px 50px',
                fieldLabel: i18n.getKey('placeholder'),
                itemId: 'placeholders',
                valueSource: 'storeProxy',//从proxy中取值需配置该属性
                gridConfig: {
                    multiSelect: true,
                    selType: 'checkboxmodel',
                    store: gridStore,
                    width: 950,
                    columns: {
                        defaults: {
                            sortable: false,
                            menuDisabled: true,
                        },
                        items: [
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
                                                index = store.pageSize * (store.currentPage - 1) + rowIndex,
                                                localTemplate = view.ownerCt.ownerCt.ownerCt.ownerCt;

                                            controller.PlaceHolderWind(view, record, localTemplate, index);
                                        }
                                    },
                                    {
                                        iconCls: 'icon_remove icon_margin',
                                        itemId: 'actionremove',
                                        tooltip: 'Remove',
                                        handler: function (view, rowIndex, colIndex, dom, browser, record) {
                                            var store = view.getStore();
                                            var index = 0;
                                            store.proxy.data.forEach(function (item, i) {
                                                if (item.uniqueId == record.get('uniqueId')) {
                                                    index = i;
                                                }
                                            });
                                            Ext.Array.splice(store.proxy.data, index, 1);
                                            var maxPage = Math.ceil(store.proxy.data.length / store.lastOptions.limit);
                                            store.loadPage(maxPage < store.currentPage ? maxPage : store.currentPage);
                                        }
                                    }
                                ]
                            },
                            {
                                header: i18n.getKey('contentTypeId'),
                                dataIndex: 'contentTypeId',
                                width: 110,
                                sortable: false,
                                renderer: function (value, metadata, record) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return value;
                                }
                            },
                            {
                                header: i18n.getKey('sortOrder'),
                                dataIndex: 'sortOrder',
                                width: 100,
                                renderer: function (value, metadata, record) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return value;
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
                                }
                            },
                            {
                                header: i18n.getKey('tryRotate'),
                                dataIndex: 'tryRotate',
                                width: 80,
                                renderer: function (value, metadata, record) {
                                    var displayValue = i18n.getKey('noRotate');
                                    if (value == 'LEFT_HORIZONTAL_ROTATE') {
                                        displayValue = i18n.getKey('leftRotate');
                                    } else if (value == 'RIGHT_HORIZONTAL_ROTATE') {
                                        displayValue = i18n.getKey('rightRotate');
                                    }
                                    metadata.tdAttr = 'data-qtip="' + displayValue + '"';
                                    return displayValue;
                                }
                            },
                            {
                                header: i18n.getKey('signature'),
                                dataIndex: 'isSignature',
                                renderer: function (value, metadata, record) {
                                    return me.getIsValueStyle(value);
                                },
                            },
                            {
                                header: i18n.getKey('positionInitialized'),
                                dataIndex: 'positionInitialized',
                                width: 100,
                                renderer: function (value, metadata, record) {
                                    return me.getIsValueStyle(value);
                                }
                            },
                            {
                                header: i18n.getKey('isCutPage'),
                                dataIndex: 'isCutPage',
                                width: 100,
                                renderer: function (value, metadata, record) {
                                    return me.getIsValueStyle(value);
                                }
                            },
                            {
                                header: i18n.getKey('impressionContentTop'),
                                dataIndex: 'isOverridePage',
                                width: 120,
                                renderer: function (value, metadata, record) {
                                    return me.getIsValueStyle(value);
                                }
                            },
                            {
                                header: i18n.getKey('template') + i18n.getKey('element'),
                                dataIndex: '_id',
                                width: 100,
                                sortable: false,
                                renderer: function (value, metadata, record) {
                                    value = !record.get('positionInitialized') ? value : '';
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return value;
                                }
                            },
                            {
                                text: i18n.getKey('位置信息'),
                                flex: 1,
                                renderer: function (value, metadata, record) {
                                    if (record.get('positionInitialized') == true) {
                                        var X = record.get('x');
                                        var Y = record.get('y');
                                        var width = record.get('width');
                                        var height = record.get('height');
                                        var rotate = record.get('rotate');
                                        var str = `x:${X};y:${Y};宽:${width};高：${height};page旋转角度:${rotate}`;
                                        return str;
                                    }
                                },
                            },
                        ]
                    },
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: gridStore,
                        disabledCls: 'x-tbar-loading',
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                    }),
                    tbar: [
                        {
                            text: i18n.getKey('delete'),
                            itemId: 'delete',
                            iconCls: 'icon_delete',
                            handler: function (el) {
                                Ext.MessageBox.confirm(i18n.getKey('Confirm'), 'Confirm to delete selected?', function (btn) {
                                    if (btn == 'yes') {
                                        var grid = el.ownerCt.ownerCt;
                                        var store = grid.getStore();
                                        var deleteData = grid.getSelectionModel().getSelection();
                                        deleteData.forEach(function (record) {
                                            var index = -1;
                                            store.proxy.data.forEach(function (item, i) {
                                                if (item.sortOrder == record.get('sortOrder')) {
                                                    index = i;
                                                }
                                            });
                                            Ext.Array.splice(store.proxy.data, index, 1);
                                        })
                                        var maxPage = Math.ceil(store.proxy.data.length / store.lastOptions.limit);
                                        store.loadPage(maxPage < store.currentPage ? maxPage : store.currentPage);
                                    }
                                });
                            }
                        },
                        {
                            text: i18n.getKey('template') + i18n.getKey('import'),
                            itemId: 'batchAdd',
                            iconCls: 'icon_add',
                            handler: function (el) {
                                var grid = el.ownerCt.ownerCt;
                                controller.BatchWind(grid, null);
                            }
                        },
                        {
                            text: i18n.getKey('MANUAL') + i18n.getKey('add'),
                            itemId: 'add',
                            iconCls: 'icon_add',
                            handler: function (el) {
                                var grid = el.ownerCt.ownerCt,
                                    localTemplate = grid.ownerCt.ownerCt.ownerCt;

                                controller.PlaceHolderWind(grid, null, localTemplate);
                            }
                        }
                    ]
                }
            }
        ];
        me.callParent();
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (Ext.isArray(data[item.name])) {
                item.setSubmitValue(data[item.name].map(function (el) {
                    el.uniqueId = JSGetUUID();
                    return el
                }))
            }
        })
    },
    getValue: function () {
        var me = this, data = {"clazz": 'com.qpp.impression.domain.container.layout.FixLayoutConfig'};
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            data[item.name] = item.gridConfig.store.proxy.data;
        });
        return data;
    }
});
