Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.EditBomItemTab", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    itemId: 'editBomItemTab',
    header: false,
    layout: 'fit',

    initComponent: function () {
        var me = this;
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.listeners = {
            tabchange: function (comp, newTab) {
                if (newTab.itemId == 'spuRtTypeObject') {
                    newTab.getStore().initSortable();
                    newTab.getStore().sort('value', 'DESC');
                }
            }
        };

        var materialId = me.getQueryString('materialId') || me.materialData._id;
        var isLeaf = me.getQueryString('isLeaf');
        var parentId = me.getQueryString('parentId');
        var isOnly = me.getQueryString('isOnly');
        me.callParent(arguments);
        if (materialId) {//有传物料id或者传了在物料继承树中获得的物料数据
            controller.showMaterialInfo(me, materialId, isLeaf, parentId);
        }
    },
    refreshData: function (data, isLeaf, parentId) {
        var me = this;
        var type = data.type;
        me.data = data;
        data.isLeaf = isLeaf;
        if (!me.componentInit)
            me.addItem(data);
        me.setTitle(i18n.getKey('material') + ':' + data.name);
        if (!Ext.isEmpty(me.record)) {
            Ext.Array.each(me.items.items, function (item) {
                item.refreshData(me.record.data);
            });
        }
        me.setActive(me.items.items[0]);

    },

    getValues: function () {
        var me = this;
        var formTab = me.getComponent('bomItemBaseInfo');
        var baseInfo = formTab.getValue();
        var constraint = me.getComponent('constraint');
        var data = {};
        data = Ext.Object.merge(data, baseInfo);
        data.constraints = constraint.getValue();
        if (data.clazz == 'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem') {
            var optionalMaterial = me.getComponent('optionalMaterial').getValue();
            data = Ext.Object.merge(data, optionalMaterial);
        } else if (data.clazz == 'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem') {
            var optionalMaterial = me.getComponent('optionalMaterial').getValue();
            var bomItemRange = me.getComponent('bomItemRange').getValue();
            data = Ext.Object.merge(data, optionalMaterial);
            data.bomItemRange = bomItemRange;
        } else if (data.clazz == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
            data.material = data.displayMaterial;
            data.material.idReference = data.material._id;
        }
        if (formTab.isValid()) {
            return data;
        }
    },
    addItem: function (data) {
        var me = this;
       /* var saveButton = me.child("toolbar").getComponent("btnSave");
        saveButton.setDisabled(false);*/
        var baseInfo = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.BomItemBaseInfo', {
            /*store: me.store,*/
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var constraints = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.Constraints', {
            //store: me.store,
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        //var decision = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.Decision');
        var bomItemRange = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.BomItemRange', {
            //store: me.store,
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var optionalMaterial = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.OptionalMaterial', {
            //store: me.store,
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var bomItemType = me.bomItemType.split('.').pop();
        if (Ext.isEmpty(bomItemType)) {
            bomItemType = data.clazz.split('.').pop();
        }
        if (bomItemType == 'CompleteMBomItem') {
            me.add([baseInfo, constraints]);
        } else if (bomItemType == 'OptionalMBomItem') {
            me.add([baseInfo, optionalMaterial, constraints]);
        } else if (bomItemType == 'UnassignedMBomItem') {
            me.add([baseInfo, bomItemRange, optionalMaterial, constraints]);
        }

        me.componentInit = true;
    },
    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
});
