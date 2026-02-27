/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElementSize", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: ['widget.composingel'],
    requires: [
        "CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElementSize",
        "CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ComposingElementSize"
    ],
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
    formComp: null,
    initComponent: function () {
        var me = this,
            {formComp} = me,
            gridStore = Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElementSize", {
                data: me.data
            }),
            controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.ComposingElementSize');
        me.items = [
            {
                xtype: 'gridfield',
                fieldLabel: i18n.getKey('sizeConfig'),
                itemId: 'sizeConfigGrid',
                //minHeight: 150,
                gridConfig: {
                    renderTo: JSGetUUID(),
                    store: gridStore,
                    minHeight: 360,
                    width: 950,
                    columns: [
                        {
                            xtype: 'rownumberer',
                            tdCls: 'vertical-middle'
                        },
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
                                        var store = view.getStore();
                                        var record = store.getAt(rowIndex);
                                        var elementType = record.get('clazz').indexOf('AssociatedComposingElement') > 0 ? 'AssociatedComposingElement' : 'ExpressionComposingElement';
                                        var index = store.pageSize * (store.currentPage - 1) + rowIndex;
                                        var sheetTemplateIds = formComp.getSheetTemplateIds();
                                        controller.ComposingElementWind(sheetTemplateIds, view, elementType, record, index);
                                    }
                                },
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        var index = store.pageSize * (store.currentPage - 1) + rowIndex
                                        Ext.Array.splice(store.proxy.data, index, 1);
                                        //store.removeAt(rowIndex);
                                        store.load();
                                    }
                                },
                            ]
                        },
                        {
                            header: i18n.getKey('key'),
                            dataIndex: 'key',
                            width: 150,
                        },
                        {
                            header: i18n.getKey('type'),
                            dataIndex: 'clazz',
                            width: 300,
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value.split('.').pop();
                            }
                        },
                        {
                            header: i18n.getKey('composingElement'),
                            dataIndex: 'composingElement',
                            width: 180,
                            xtype: 'atagcolumn',
                            clickHandler: function (value, metaData, record) {
                                JSOpen({
                                    id: 'pageconfigpage',
                                    url: path + 'partials/compose/pageconfig/main.html?_id=' + value,
                                    title: i18n.getKey('pageConfig'),
                                    refresh: true
                                })
                            }
                        },
                        {
                            xtype: 'valueexcomponentcolumn',
                            text: i18n.getKey('width'),
                            dataIndex: 'width',
                            tdCls: 'vertical-middle',
                            itemId: 'width',
                            nullCanEdit: false,
                            canChangeValue: false,
                        },
                        {
                            xtype: 'valueexcomponentcolumn',
                            text: i18n.getKey('height'),
                            dataIndex: 'height',
                            tdCls: 'vertical-middle',
                            itemId: 'height',
                            flex: 1,
                            nullCanEdit: false,
                            canChangeValue: false,
                        }
                    ],
                    bbar: {
                        xtype: 'pagingtoolbar',
                        store: gridStore,
                        disabledCls: 'x-tbar-loading',
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                    },
                    tbar: [
                        {
                            text: i18n.getKey('addAssociatedComposing'),
                            itemId: 'addAssociatedComposing',
                            iconCls: 'icon_add',
                            handler: function (el) {
                                var grid = el.ownerCt.ownerCt,
                                    sheetTemplateIds = formComp.getSheetTemplateIds();
                                controller.ComposingElementWind(sheetTemplateIds, grid, 'AssociatedComposingElement');
                            }
                        },
                        {
                            text: i18n.getKey('addExpressionComposing'),
                            itemId: 'addExpressionComposing',
                            iconCls: 'icon_add',
                            handler: function (el) {
                                var grid = el.ownerCt.ownerCt,
                                    sheetTemplateIds = formComp.getSheetTemplateIds();
                                controller.ComposingElementWind(sheetTemplateIds, grid, 'ExpressionComposingElement');
                            }
                        }
                    ]
                }
            }
        ];
        me.callParent(arguments);
    },

    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            item.setSubmitValue(data)
        })
    },
    getValue: function () {
        var me = this, data = [];
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            data = item.gridConfig.store.proxy.data;
        });
        return data;
    },

    checkExpression: function (value, field) {
        return new Ext.button.Button({
            text: '<div style="color: #666666">' + i18n.getKey('expression') + '</div>',
            frame: false,
            width: 100,
            style: {
                background: '#F5F5F5'
            },
            handler: function (comp) {
                var win = Ext.create("Ext.window.Window", {
                    itemId: field + "expression",
                    width: 600,
                    height: 500,
                    modal: true,
                    autoScroll: true,
                    title: i18n.getKey(field) + i18n.getKey('expression'),
                    html: value
                });
                win.show();
            }

        });
    }
});
