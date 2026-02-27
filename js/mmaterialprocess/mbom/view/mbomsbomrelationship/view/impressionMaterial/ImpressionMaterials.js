Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.ImpressionMaterials", {
    extend: "Ext.grid.Panel",
    autoScroll: true,
    header: false,
    viewConfig: {
        enableTextSelection: true
    },
    constructor: function (config) {
        var me = this;
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.controller.Controller');
        me.store = Ext.create("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.store.ImpressionMaterialStore", {
            data: []
        });
        me.mmtId = me.data.mmtId;
        me.smtId = me.data.smtId;
        me.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                sortable: false,
                resizable: false,
                width: 70,
                tdCls: 'vertical-middle',
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_edit icon_margin',
                        tooltip: i18n.getKey('update'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = me.store;
                            var editOrNew = 'modify';
                            controller.editImpressionMaterial(store, record, editOrNew, me.mmtId);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actiondelete',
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
            }, {
                dataIndex: 'impressionType',
                text: i18n.getKey('impressionType'),
                tdCls: 'vertical-middle',
                itemId: 'impressionType',
                width: 180
            }, {
                dataIndex: 'order',
                text: i18n.getKey('sortOrder'),
                tdCls: 'vertical-middle',
                itemId: 'sortOrder',
                width: 180
            },{
                dataIndex: 'materialPath',
                text: i18n.getKey('materialPath'),
                tdCls: 'vertical-middle',
                itemId: 'paths',
                width: 600,
                renderer: function (value,metadata) {
                    metadata.tdAttr = 'data-qtip="' + value.path + '"';
                    return value.paths.path;
                }
            }];
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('add'),
                // hidden: me.data.parentId != null,
                handler: function () {
                    var grid = this.ownerCt.ownerCt;
                    var editOrNew = 'add';
                    controller.editImpressionMaterial(grid.store, null, editOrNew, me.mmtId);
                }
            }
        ];
        me.callParent(arguments);
        me.content = me;
        window.controller = controller;
        if(me.editOrNew == 'edit'){
            me.refreshData(me.record.data);
        }
    },
    getValue: function () {
        var me = this;
        var records = [];
        me.store.data.items.forEach(function (item) {
            var recordData = item.data;
            records.push(recordData);
        });
        return records;
    },

    refreshData: function (data) {
        var me = this;
        me.data = data;
        var store = me.store;
        store.removeAll();
        var impressionMaterials = data.impressionMaterials;
        store.add(impressionMaterials);

    }

});
