Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.SubRelations", {
    extend: "Ext.grid.Panel",
    defaults: {
        width: 150,
        tdCls: 'vertical-middle'
    },
    isReadOnly: false,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('SubRelations');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');
        me.store = Ext.create("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.SubRelationStore", {
            data: []
        });
        me.columns = [
            {
                xtype: 'rownumberer'
            },
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                sortable: false,
                tdCls: 'vertical-middle',
                resizable: false,
                width: 70,
                menuDisabled: true,
                items: [
                    {
                        iconCls: me.isReadOnly ? 'icon_query' : 'icon_edit icon_margin',
                        itemId: 'actionedit',
                        tooltip: me.isReadOnly ? i18n.getKey('check') : i18n.getKey('modify'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = view.getStore();
                            me.topTab = me.ownerCt;
                            var editSubRelationTab = me.topTab.getComponent('editSubRelationTab');
                            if (editSubRelationTab) {
                                editSubRelationTab.close();
                            }
                            var editSubRelationTab = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.EditSubRelationTab', {
                                editOrNew: 'edit',
                                record: record,
                                isReadOnly: me.isReadOnly,
                                closable: true,
                                store: store,
                                data: me.data
                            }).show();
                            me.topTab.add(editSubRelationTab);
                            me.topTab.setActiveTab(editSubRelationTab);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actiondelete',
                        disabled: me.isReadOnly,
                        tooltip: i18n.getKey('remove'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = view.getStore();
                            Ext.Msg.confirm('提示', '确定删除？', callback);

                            function callback(id) {
                                if (id === 'yes') {
                                    store.removeAt(rowIndex);
                                }
                            }
                        }
                    }
                ]
            },
            {
                dataIndex: 'description',
                text: i18n.getKey('description'),
                width: 200,
                tdCls: 'vertical-middle',
                itemId: 'description',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                dataIndex: 'smtPath',
                text: i18n.getKey('smtPath'),
                tdCls: 'vertical-middle',
                flex: 3,
                itemId: 'smtPath',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return JSAutoWordWrapStr(value);
                }
            },
            {
                dataIndex: 'actualMmtPaths',
                text: i18n.getKey('mmJsonPath'),
                flex: 5,
                itemId: 'mmtPath',
                tdCls: 'vertical-middle',
                maxLineCount: 1,
                xtype: 'uxarraycolumnv2',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value.paths.path + '"';
                    return JSAutoWordWrapStr(value.paths.path);
                }
            }, {
                dataIndex: 'impressionMaterials',
                text: i18n.getKey('impressionMaterial'),
                flex: 5,
                itemId: 'impressionMaterials',
                tdCls: 'vertical-middle',
                maxLineCount: 1,
                xtype: 'uxarraycolumnv2',
                renderer: function (value, metadata) {
                    return i18n.getKey('impressionType') + '：' + value.impressionType + ';' + i18n.getKey('path') + '：' + value.materialPath.paths.path;
                }
            }
        ];
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('create'),
                iconCls: 'icon_create',
                disabled: me.isReadOnly,
                handler: function () {
                    var grid = this.ownerCt.ownerCt;
                    var store = grid.getStore();
                    me.topTab = me.ownerCt;
                    var editOrNew = 'add';
                    /*Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.EditSubRelationWin', {
                        editOrNew: 'new',
                        record: null,
                        store: store,
                        data: me.data
                    }).show();*/
                    var editSubRelationTab = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.EditSubRelationTab', {
                        editOrNew: 'new',
                        record: null,
                        closable: true,
                        store: store,
                        data: me.data
                    }).show();
                    me.topTab.add(editSubRelationTab);
                    me.topTab.setActiveTab(editSubRelationTab);
                }
            }
        ];
        me.callParent(arguments);
        me.content = me;

    },
    getValue: function () {
        var me = this;
        var dataArray = [];
        var dataObject = {};
        me.store.data.items.forEach(function (item) {
            var data = item.data;
            dataArray.push(data);

        });
        return dataArray;
    },

    refreshData: function (data) {

        var me = this;
        var store = me.getStore();

        store.removeAll();
        if (!Ext.isEmpty(data.subRelations)) {
            store.add(data.subRelations);
        }


    },
    openEditTab: function () {

    }

});
