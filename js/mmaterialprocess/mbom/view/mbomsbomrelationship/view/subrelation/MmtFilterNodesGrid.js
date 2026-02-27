Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.MmtFilterNodesGrid", {
    extend: "Ext.grid.Panel",
    itemId: 'mmtFilterNodesGrid',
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
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');
        me.store = Ext.create("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.MmtPathExStore", {
            data: []
        });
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
                        controller.addMmtPathEx(store, record, editOrNew,me.mmtId);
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
                            if(id === 'yes'){
                                store.removeAt(rowIndex);
                            }
                        }
                    }
                }
            ]
        },{
            dataIndex: 'paths',
            text: i18n.getKey('paths'),
            tdCls: 'vertical-middle',
            itemId: 'paths',
            width: 600,
            renderer: function (value,metadata) {
                metadata.tdAttr = 'data-qtip="' + value.path + '"';
                return value.path;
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
                    controller.addMmtPathEx(grid.store, null, editOrNew,me.mmtId);
                }
            }
        ];
        me.callParent(arguments);
        me.content = me;
        window.controller = controller;
    },
    getValue: function () {
        var me = this;
        var attributes = [];
        me.store.data.items.forEach(function (item) {
            var attributeData = item.data;
            attributes.push(attributeData);
        });
        return attributes;
    },

    setValue: function (data) {
        var me = this;
        me.data = data;
        var store = me.store;
        store.removeAll();
        var actualMmtPaths = data.actualMmtPaths;
        store.add(actualMmtPaths);

    }

});
