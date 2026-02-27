/**
 *详细页
 **/
Ext.syncRequire([
    'CGP.mmaterialprocess.technology.view.techblock.model.TechBlockModel',
    'CGP.common.commoncomp.QueryGrid'
]);
Ext.define('CGP.mmaterialprocess.technology.view.techblock.EditForm', {
    extend: 'Ext.form.Panel',
    alias: 'widget.infodetail',

    bodyPadding: 30,
    header: false,
    defaultType: 'textfield',
    region: 'center',
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 50
    },
    itemId: 'baseInfo',
    /**
     *重写
     */
    getValues: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.name == 'preTechs' || item.name == 'postTechs') {
                result[item.getName()] = item.getSubmitValue();
            } else (
                result[item.getName()] = item.getValue()
            )

        }
        return result;
    },
    initComponent: function () {
        var me = this;
        var techBlockModel = null;
        if (me.editOrNew == 'modify') {
            techBlockModel = Ext.ModelManager.getModel("CGP.mmaterialprocess.technology.view.techblock.model.TechBlockModel");
        }

        me.items = [
            {
                fieldLabel: i18n.getKey('id'),
                name: '_id',
                hidden: true,
                fieldStyle: 'background-color:silver',
                itemId: 'id',
                value: me.techBlockId,
                readOnly: true
            },
            {
                fieldLabel: i18n.getKey('type'),
                name: 'clazz',
                xtype: 'combo',
                editable: false,
                value: 'com.qpp.qris.eds.domain.techblock.SingleTechBlock',
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', {name: 'value', type: 'string'}],
                    data: [
                        {
                            name: i18n.getKey('SingleTechBlock'),
                            value: 'com.qpp.qris.eds.domain.techblock.SingleTechBlock'
                        },
                        {
                            name: i18n.getKey('PreTechBlock'),
                            value: 'com.qpp.qris.eds.domain.techblock.PreTechBlock'
                        }, {
                            name: i18n.getKey('PostTechBlock'),
                            value: 'com.qpp.qris.eds.domain.techblock.PostTechBlock'
                        },
                    ]
                }),
                listeners: {
                    change: function (comp, newValue, oldValue) {
                        var form = comp.ownerCt;
                        var preTechs = form.getComponent('preTechs');
                        var postTechs = form.getComponent('postTechs');
                        if (newValue == 'com.qpp.qris.eds.domain.techblock.SingleTechBlock') {
                            preTechs.setVisible(false);
                            preTechs.setDisabled(true);
                            postTechs.setVisible(false);
                            postTechs.setDisabled(true);
                        } else if (newValue == 'com.qpp.qris.eds.domain.techblock.PostTechBlock') {
                            preTechs.setVisible(false);
                            preTechs.setDisabled(true);
                            postTechs.setVisible(true);
                            postTechs.setDisabled(false);
                        } else if (newValue == 'com.qpp.qris.eds.domain.techblock.PreTechBlock') {
                            preTechs.setVisible(true);
                            preTechs.setDisabled(false);
                            postTechs.setVisible(false);
                            postTechs.setDisabled(true);
                        }
                    }
                },
                queryMode: 'local',
                displayField: 'name',
                valueField: 'value',
                //hidden: true,
                itemId: 'type'
            },
            {
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('sortOrder'),
                name: 'absoluteOrder',
                minValue: 0
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('status'),
                name: 'state',
                editable: false,
                value: 'INEFFECTIVE',
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', {name: 'value', type: 'string'}],
                    data: [
                        {name: '正在使用', value: 'EFFECTIVE'},
                        {name: '未使用', value: 'INEFFECTIVE'}
                    ]
                }),
                queryMode: 'local',
                displayField: 'name',
                valueField: 'value',
                allowBlank: false,
                itemId: 'state'
            },
            {
                xtype: 'gridfield',
                name: 'preTechs',
                itemId: 'preTechs',
                hidden: true,
                disabled: true,
                fieldLabel: i18n.getKey('前置工艺'),
                maxHeight: 350,
                gridConfig: {
                    maxHeight: 350,
                    autoScroll: true,
                    renderTo: JSGetUUID(),
                    viewConfig: {
                        enableTextSelection: true,
                        plugins: {
                            ptype: 'gridviewdragdrop',
                            enableDrag: true,
                            enableDrop: true,
                        },
                        listeners: {
                            drop: function (dom, params, record) {
                                var me = this;
                                for (var i = 0; i < this.store.data.items.length; i++) {
                                    var item = this.store.data.items[i];
                                    item.index = i;
                                }
                                this.refresh();
                            }
                        }
                    },
                    store: Ext.create('Ext.data.Store', {
                        autoSync: true,
                        fields: [
                            {
                                name: '_id',
                                type: 'string'
                            },
                            {
                                name: 'name',
                                type: 'string'
                            },
                            {
                                name: 'clazz',
                                type: 'string'
                            }
                        ],
                        data: []
                    }),
                    tbar: [
                        {
                            xtype: 'button',
                            iconCls: 'icon_add',
                            text: i18n.getKey('add'),
                            handler: function (btn) {
                                var gridPanel = btn.ownerCt.ownerCt;
                                var excludeIds = [];
                                var gridData = gridPanel.gridField.getSubmitValue();
                                for (var i = 0; i < gridData.length; i++) {
                                    excludeIds.push(gridData[i]._id);
                                }
                                var win = Ext.create('Ext.window.Window', {
                                    modal: true,
                                    constrain: true,
                                    title: i18n.getKey('选择工艺'),
                                    items: [
                                        {
                                            header: false,
                                            xtype: 'searchcontainer',
                                            gridCfg: {
                                                editAction: false,
                                                deleteAction: false,
                                                store: Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
                                                    autoLoad: true
                                                }),
                                                viewConfig: {
                                                    enableTextSelection: true
                                                },
                                                defaults: {
                                                    width: 180

                                                },
                                                columns: [
                                                    {
                                                        text: i18n.getKey('id'),
                                                        dataIndex: '_id',
                                                        tdCls: 'vertical-middle',
                                                        width: 100,
                                                        renderer: function (value, metadata, record) {
                                                            return value;
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('tech'),
                                                        dataIndex: 'name',
                                                        tdCls: 'name',
                                                        flex: 1,
                                                        renderer: function (value, metadata, record) {
                                                            return value;
                                                        }
                                                    }]
                                            },
                                            filterCfg: {
                                                height: 50,
                                                header: false,
                                                defaults: {
                                                    width: 280,
                                                    isLike: false
                                                },
                                                items: [
                                                    {
                                                        xtype: 'textfield',
                                                        fieldLabel: i18n.getKey('id'),
                                                        itemId: '_id',
                                                        name: '_id'
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        fieldLabel: i18n.getKey('clazz'),
                                                        itemId: 'clazz',
                                                        name: 'clazz',
                                                        hidden: true,
                                                        allowReset: false,
                                                        value: 'com.qpp.qris.eds.domain.tech.Tech'

                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        hidden: true,
                                                        fieldLabel: i18n.getKey('excludeIds'),
                                                        itemId: 'excludeIds',
                                                        name: 'excludeIds',
                                                        allowReset: false,
                                                        value: '[' + excludeIds.toString() + ']'
                                                    }
                                                ]
                                            }
                                        }
                                    ],
                                    bbar: [
                                        '->',
                                        {
                                            text: i18n.getKey('ok'),
                                            itemId: 'okBtn',
                                            iconCls: 'icon_agree',
                                            handler: function (btn) {
                                                var win = this.ownerCt.ownerCt;
                                                var uxgrid = win.items.items[0];
                                                var selectedRecords = uxgrid.grid.selectedRecords;
                                                if (selectedRecords.length > 0) {
                                                    var count = gridPanel.store.getCount();
                                                    for (var i = 0; i < selectedRecords.length; i++) {
                                                        selectedRecords.items[i].index = count + i;
                                                    }
                                                    gridPanel.store.add(selectedRecords.items);
                                                    win.close();
                                                } else {

                                                }
                                            }
                                        },
                                        {
                                            text: i18n.getKey('cancel'),
                                            iconCls: 'icon_cancel',
                                            handler: function (btn) {
                                                me.close()
                                            }
                                        }
                                    ]
                                });
                                win.show();
                            }
                        },
                        {
                            xtype: 'displayfield',
                            value: '<font color="gray">可拖拽调整工艺顺序</font>'
                        }],
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            tdCls: 'vertical-middle',
                            itemId: 'actioncolumn',
                            width: 60,
                            sortable: false,
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        store.removeAt(rowIndex);
                                        for (var i = 0; i < store.data.items.length; i++) {
                                            var item = store.data.items[i];
                                            item.index = i;
                                        }
                                        view.refresh();
                                    }
                                }
                            ]
                        },
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            text: i18n.getKey('id'),
                            dataIndex: '_id',
                            tdCls: 'vertical-middle',
                            width: 100,
                            renderer: function (value, metadata, record) {
                                return value;
                            }
                        },
                        {
                            text: i18n.getKey('name'),
                            dataIndex: 'name',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            renderer: function (value, metadata, record) {
                                return value;
                            }
                        }
                    ]
                }
            },
            {
                xtype: 'gridfield',
                name: 'postTechs',
                itemId: 'postTechs',
                fieldLabel: i18n.getKey('后置工艺'),
                maxHeight: 350,
                hidden: true,
                disabled: true,
                gridConfig: {
                    maxHeight: 350,
                    autoScroll: true,
                    renderTo: JSGetUUID(),
                    viewConfig: {
                        enableTextSelection: true,
                        plugins: {
                            ptype: 'gridviewdragdrop',
                            enableDrag: true,
                            enableDrop: true,
                        },
                        listeners: {
                            drop: function (dom, params, record) {
                                var me = this;
                                for (var i = 0; i < this.store.data.items.length; i++) {
                                    var item = this.store.data.items[i];
                                    item.index = i;
                                }
                                this.refresh();
                            }
                        }
                    },
                    store: Ext.create('Ext.data.Store', {
                        autoSync: true,
                        fields: [
                            {
                                name: '_id',
                                type: 'string'
                            },
                            {
                                name: 'name',
                                type: 'string'
                            },
                            {
                                name: 'clazz',
                                type: 'string'
                            }
                        ],
                        data: []
                    }),
                    tbar: [
                        {
                            xtype: 'button',
                            iconCls: 'icon_add',
                            text: i18n.getKey('add'),
                            handler: function (btn) {
                                var gridPanel = btn.ownerCt.ownerCt;
                                var excludeIds = [];
                                var gridData = gridPanel.gridField.getSubmitValue();
                                for (var i = 0; i < gridData.length; i++) {
                                    excludeIds.push(gridData[i]._id);
                                }
                                var win = Ext.create('Ext.window.Window', {
                                    modal: true,
                                    constrain: true,
                                    title: i18n.getKey('选择工艺'),
                                    items: [
                                        {
                                            header: false,
                                            xtype: 'searchcontainer',
                                            gridCfg: {
                                                editAction: false,
                                                deleteAction: false,
                                                store: Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
                                                    autoLoad: true
                                                }),
                                                viewConfig: {
                                                    enableTextSelection: true
                                                },
                                                defaults: {
                                                    width: 180

                                                },
                                                columns: [
                                                    {
                                                        text: i18n.getKey('id'),
                                                        dataIndex: '_id',
                                                        tdCls: 'vertical-middle',
                                                        width: 100,
                                                        renderer: function (value, metadata, record) {
                                                            return value;
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('tech'),
                                                        dataIndex: 'name',
                                                        tdCls: 'name',
                                                        flex: 1,
                                                        renderer: function (value, metadata, record) {
                                                            return value;
                                                        }
                                                    }]
                                            },
                                            filterCfg: {
                                                height: 50,
                                                header: false,
                                                defaults: {
                                                    width: 280,
                                                    isLike: false
                                                },
                                                items: [
                                                    {
                                                        xtype: 'textfield',
                                                        fieldLabel: i18n.getKey('id'),
                                                        itemId: '_id',
                                                        name: '_id'
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        fieldLabel: i18n.getKey('clazz'),
                                                        itemId: 'clazz',
                                                        name: 'clazz',
                                                        hidden: true,
                                                        allowReset: false,
                                                        value: 'com.qpp.qris.eds.domain.tech.Tech'

                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        hidden: true,
                                                        fieldLabel: i18n.getKey('excludeIds'),
                                                        itemId: 'excludeIds',
                                                        name: 'excludeIds',
                                                        allowReset: false,
                                                        value: '[' + excludeIds.toString() + ']'
                                                    }
                                                ]
                                            }
                                        }
                                    ],
                                    bbar: [
                                        '->',
                                        {
                                            text: i18n.getKey('ok'),
                                            itemId: 'okBtn',
                                            iconCls: 'icon_agree',
                                            handler: function (btn) {
                                                var win = this.ownerCt.ownerCt;
                                                var uxgrid = win.items.items[0];
                                                var selectedRecords = uxgrid.grid.selectedRecords;
                                                if (selectedRecords.length > 0) {
                                                    var count = gridPanel.store.getCount();
                                                    for (var i = 0; i < selectedRecords.length; i++) {
                                                        selectedRecords.items[i].index = count + i;
                                                    }
                                                    gridPanel.store.add(selectedRecords.items);
                                                    win.close();
                                                } else {

                                                }
                                            }
                                        },
                                        {
                                            text: i18n.getKey('cancel'),
                                            iconCls: 'icon_cancel',
                                            handler: function (btn) {
                                                me.close()
                                            }
                                        }
                                    ]
                                });
                                win.show();
                            }
                        },
                        {
                            xtype: 'displayfield',
                            value: '<font color="gray">可拖拽调整工艺顺序</font>'
                        }],
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            tdCls: 'vertical-middle',
                            itemId: 'actioncolumn',
                            width: 60,
                            sortable: false,
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        store.removeAt(rowIndex);
                                        for (var i = 0; i < store.data.items.length; i++) {
                                            var item = store.data.items[i];
                                            item.index = i;
                                        }
                                        view.refresh();
                                    }
                                }
                            ]
                        },
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            text: i18n.getKey('id'),
                            dataIndex: '_id',
                            tdCls: 'vertical-middle',
                            width: 100,
                            renderer: function (value, metadata, record) {
                                return value;
                            }
                        },
                        {
                            text: i18n.getKey('name'),
                            dataIndex: 'name',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            renderer: function (value, metadata, record) {
                                return value;
                            }
                        }
                    ]
                }
            },
            {
                name: 'description',
                xtype:
                    'textarea',
                fieldLabel:
                    i18n.getKey('description')

            }
        ];
        me.tbar = [{
            xtype: 'button',
            text: i18n.getKey('save'),
            iconCls: 'icon_save',
            handler: function () {
                var data = me.getValues();
                me.saveRecord(me.editOrNew, data);
            }
        }];
        me.callParent(arguments);
        if (!Ext.isEmpty(me.techBlockId)) {
            techBlockModel.load(me.techBlockId, {
                success: function (record, operation) {
                    techBlockModel = record;
                    me.refreshData(record.data);
                }
            });
        }
    },
    refreshData: function (data) {
        var me = this;
        me.recordId = data._id;
        Ext.Array.each(me.items.items, function (item) {
            if (item.name == 'preTechs' || item.name == 'postTechs') {
                item.setSubmitValue(data[item.name]);
            } else {
                item.setValue(data[item.name]);
            }
        });
    },
    saveRecord: function (editOrNew, data) {
        var me = this;
        var mask = me.setLoading();
        var primaryTech = {
            clazz: me.techType,
            idReference: me.techId
        };
        data.primaryTech = primaryTech;
        var url = mBomApiPath + 'api/eds/techblocks';
        var method = 'POST';
        if (editOrNew == 'modify') {
            url = mBomApiPath + 'api/eds/techblocks/' + me.recordId;
            method = 'PUT';
        } else {
            delete data._id;
        }
        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response, options) {
                var resp = Ext.JSON.decode(response.responseText);
                if (resp.success) {
                    mask.hide();
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveSuccess'), function () {
                        if (editOrNew == 'new') {
                            me.setTitle(i18n.getKey('modify') + i18n.getKey('techBlock'));
                            me.editOrNew = 'modify';
                            me.recordId = resp.data._id;
                        }
                    });
                } else {
                    mask.hide();
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + resp.data.message)
                }
            },
            failure: function (response, options) {
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
            },
            callback: function () {
                mask.hide();
            }
        });
    },
    addLocalTech: function (store, record, editOrNew) {
        Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.EditCritical', {
            store: store,
            record: record,
            editOrNew: editOrNew
        }).show();
    }
});
