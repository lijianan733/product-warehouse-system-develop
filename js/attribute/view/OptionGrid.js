/**
 * @Description:
 * @author nan
 * @date 2023/10/31
 */
Ext.define("CGP.attribute.view.OptionGrid", {
    extend: 'Ext.ux.form.field.GridFieldExtendContainer',
    alias: 'widget.option_grid',
    width: 1000,
    isFormField: true,
    valueType: 'String',
    initComponent: function () {
        var me = this;
        var controller = Ext.create("CGP.attribute.controller.Edit");
        me.gridConfig = {
            width: 900,
            maxHeight: 500,
            selModel: new Ext.selection.RowModel({
                mode: 'MULTI'
            }),
            store: Ext.create("CGP.attribute.store.LocalAttributeOption", {
                remoteSort: false,
                listeners: {
                    load: function (store, records) {
                        store.sort('sortOrder', 'ASC');
                    }
                }
            }),
            viewConfig: {
                enableTextSelection: true,
                listeners: {
                    drop: function (node, Object, overModel, dropPosition, eOpts) {
                        var view = this;
                        this.store.suspendAutoSync();//挂起数据同步
                        view.ownerCt.suspendLayouts();
                        view.store.suspendEvents(true);//挂起事件粗触发，false表示丢弃事件，true表示阻塞事件队列*/
                        var data = this.store.data.items;
                        for (var i = 0; i < data.length; i++) {
                            data[i].index = i;
                            data[i].set('sortOrder', i);
                        }
                        this.store.sync({
                            callback: function () {
                                view.store.resumeEvents();//恢复事件触发
                                view.ownerCt.resumeLayouts();
                            }
                        });//同步数据
                    }
                },
                plugins: {
                    ptype: 'gridviewdragdrop',
                    dragText: 'Drag and drop to reorganize',
                }
            },
            columns: [
                {
                    xtype: 'rownumberer',
                    autoSizeColumn: false,
                    itemId: 'rownumberer',
                    width: 45,
                    resizable: true,
                    menuDisabled: true,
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
                                var page = me.ownerCt.ownerCt;
                                var valueType = page.form.getComponent('valueType').getValue();
                                controller.openOptionWindow(page, record, valueType);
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
                    xtype: 'imagecolumn',
                    dataIndex: 'imageUrl',
                    text: i18n.getKey('image'),
                    width: 150,
                    tdCls: 'vertical-middle',
                    buildUrl: function (value, metadata, record) {
                        return imageServer + value;
                    },
                    buildPreUrl: function (value, metadata, record) {
                        return imageServer + value;
                    },
                    buildTitle: function (value, metadata, record) {
                        return i18n.getKey('check') + ` < ${value} > ` + i18n.getKey('预览图');
                    },
                },
                {
                    text: i18n.getKey('id'),
                    sortable: false,
                    dataIndex: 'id',
                    width: 100,
                    renderer: function (value) {
                        if (value < 0) {
                            return '';
                        } else {
                            return value;
                        }
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('code'),
                    sortable: false,
                    dataIndex: 'code',
                    width: 100
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('description'),
                    sortable: false,
                    dataIndex: 'name',
                    width: 140,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip ="' + value + '"';
                        return value;
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('displayValue'),
                    sortable: false,
                    dataIndex: 'displayValue',
                    width: 100,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip ="' + value + '"';
                        return value;
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('value'),
                    sortable: false,
                    dataIndex: 'value',
                    width: 100,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip ="' + value + '"';
                        return value;
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('简述'),
                    sortable: false,
                    dataIndex: 'shortDesc',
                    flex: 1,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip ="' + value + '"';
                        return value;
                    }
                },
                {
                    xtype: 'componentcolumn',
                    minWidth: 120,
                    text: i18n.getKey('多语言配置'),
                    renderer: function (value, metadata, record) {
                        if (record.get("id") <= 0) {
                            return '配置保存后才可配置多语言';
                        } else {
                            return {
                                xtype: 'multilanguage_button',
                                hidden: record.get("id") <= 0,
                                ui: 'default-toolbar-small',
                                width: 120,
                                btnAlwaysShow: true,
                                objectClazz: 'com.qpp.cgp.domain.attribute.AttributeOption',
                                objectId: record.get("id") <= 0 ? null : record.get("id")
                            }
                        }
                    }
                },
            ],
            tbar: [
                {
                    text: i18n.getKey('addOption'),
                    iconCls: 'icon_create',
                    handler: function (btn) {
                        var page = me.ownerCt.ownerCt;
                        var valueType = page.form.getComponent('valueType').getValue();
                        controller.openOptionWindow(page, null, valueType);
                    }
                },
                {
                    xtype: 'displayfield',
                    value: '选中行号拖拽调整选项顺序',
                    fieldStyle: {
                        color: 'red'
                    },
                }
            ]
        };
        me.callParent();
    }
})
