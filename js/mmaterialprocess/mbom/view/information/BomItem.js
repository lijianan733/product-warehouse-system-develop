Ext.define("CGP.mmaterialprocess.mbom.view.information.BomItem", {
    extend: "Ext.panel.Panel",
    itemId: 'bomItem',
    autoScroll: true,
    viewConfig: {
        enableTextSelection: true
    },
    constructor: function (config) {
        var me = this;
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('bomItem');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.store = Ext.create("CGP.mmaterialprocess.mbom.store.BomItem", {
            data: [],
            id: 'BomItem'
        });
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('add') + 'BomItem',
                id: 'addBomItem',
                // hidden: me.data.parentId != null,
                handler: function () {
                    var grid = this.ownerCt.ownerCt;
                    var editOrNew = 'add';
                    controller.selectBomItemType(grid.store, null, editOrNew, me.data);
                }
            },
            {
                text: i18n.getKey('check') + i18n.getKey('bomStructure'),
                xtype: 'button',
                handler: function () {
                    var id = me.data['_id'];
                    var name = me.data['name'];
                    var clazz = me.data['clazz'];
                    var type = clazz;
                    var state = me.data['state'];
                    console.log(state);
                    JSOpen({
                        id: 'mbom_bomtree',
                        url: path + "partials/mmaterialprocess/mbom/bomtree.html?materialId=" + id + '&materialName=' + name + '&type=' + clazz + '&state=' + state,
                        title: i18n.getKey('produce') + i18n.getKey('bomTree') + '(' + id + ')',
                        refresh: true
                    });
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

    refreshData: function (data) {
        var me = this;
        me.data = data;
        var store = me.store;
        store.removeAll();
        me.removeAll();
        var childItems = data.childItems;
        var UnassignBOMItemGridStore = Ext.create("CGP.mmaterialprocess.mbom.store.BomItem", {
            data: [],
            storeId: 'UnassignBOMItemGridStore'
        });
        var FixedBOMItemGridStore = Ext.create("CGP.mmaterialprocess.mbom.store.BomItem", {
            data: [],
            storeId: 'FixedBOMItemGridStore'
        });
        var OptionalBOMItemGridStore = Ext.create("CGP.mmaterialprocess.mbom.store.BomItem", {
            data: [],
            storeId: 'OptionalBOMItemGridStore'
        });
        var singleBOMItemGridStore = Ext.create("CGP.mmaterialprocess.mbom.store.BomItem", {
            data: [],
            storeId: 'singleBOMItemGridStore'
        });
        var multiBOMItemGridStore = Ext.create("CGP.mmaterialprocess.mbom.store.BomItem", {
            data: [],
            storeId: 'multiBOMItemGridStore'
        });
        var FixedBOMItemGrid = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.bomItemSubGrid.FixedBOMItemGrid', {
            gridstore: FixedBOMItemGridStore,
            id: 'FixedBOMItemGrid',
            data: me.data,
            title: '<font color=green>' + i18n.getKey('CompleteMBomItem') + '</font>'

        });
        var UnassignBOMItemGrid = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.bomItemSubGrid.UnassignBOMItemGrid', {
            gridstore: UnassignBOMItemGridStore,
            id: 'UnassignBOMItemGrid',
            data: me.data,
            title: '<font color=green>' + i18n.getKey('UnassignBOMItem') + '</font>'
        });
        var OptionalBOMItemGrid = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.bomItemSubGrid.OptionalBOMItemGrid', {
            gridstore: OptionalBOMItemGridStore,
            id: 'OptionalBOMItemGrid',
            data: me.data,
            title: '<font color=green>' + i18n.getKey('OptionalBomItem') + '</font>'
        });
        var singleBOMItemGrid = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.bomItemSubGrid.SingleMBomItemGrid', {
            gridstore: singleBOMItemGridStore,
            id: 'singleBOMItemGrid',
            data: me.data,
            title: '<font color=green>' + i18n.getKey('singleBOMItem') + '</font>'
        });
        var multiBOMItemGrid = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.bomItemSubGrid.MultiMBomItemGrid', {
            gridstore: multiBOMItemGridStore,
            id: 'multiBOMItemGrid',
            data: me.data,
            title: '<font color=green>' + i18n.getKey('multiBOMItem') + '</font>'
        });
        me.add(FixedBOMItemGrid, OptionalBOMItemGrid, UnassignBOMItemGrid, singleBOMItemGrid, multiBOMItemGrid);
        if (!Ext.isEmpty(childItems)) {
            store.add(childItems);
            Ext.Array.each(childItems, function (record) {
                if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem') {
                    UnassignBOMItemGridStore.add(record);
                    if (UnassignBOMItemGrid.isHidden) {
                        UnassignBOMItemGrid.setVisible(true);
                    }
                } else if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                    FixedBOMItemGridStore.add(record);
                    if (FixedBOMItemGrid.isHidden) {
                        FixedBOMItemGrid.setVisible(true);
                    }
                } else if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem') {
                    OptionalBOMItemGridStore.add(record);
                    if (OptionalBOMItemGrid.isHidden) {
                        OptionalBOMItemGrid.setVisible(true);
                    }
                } else if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem') {
                    singleBOMItemGridStore.add(record);
                    if (singleBOMItemGrid.isHidden) {
                        singleBOMItemGrid.setVisible(true);
                    }
                } else if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.MultiBOMItem') {
                    multiBOMItemGridStore.add(record);
                    if (multiBOMItemGrid.isHidden) {
                        multiBOMItemGrid.setVisible(true);
                    }
                }
            });
        }
    }
});
