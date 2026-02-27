Ext.define("CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditBomItemTab", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    itemId: 'editBomItemTab',
    header: false,
    layout: 'fit',
    isShowTBar: true,
    saveHandler: function () {
        var me = this;
        var formTab = me.getComponent('bomItemBaseInfo');
        var optionalMaterialForm = me.getComponent('optionalMaterial');
        var bomItemRangeForm = me.getComponent('bomItemRange');

        //校验
        if (formTab.isValid() == false) {
            me.setActiveTab(formTab);
            return;
        }
        if (optionalMaterialForm) {
            if (optionalMaterialForm.isValid() == false) {
                me.setActiveTab(optionalMaterialForm);
                return;
            }
        }
        if (bomItemRangeForm) {
            if (bomItemRangeForm.isValid() == false) {
                me.setActiveTab(bomItemRangeForm);
                return;
            }
        }

        //获取数据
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

        //发送请求
        var lm = me.setLoading();
        if (me.editOrNew == 'add') {//这是添加的代码操作
            var bomItemId = JSGetCommonKey(false);
            if (!Ext.isEmpty(bomItemId)) {
                var bomItemIdStr = bomItemId.toString();
                data._id = bomItemIdStr;
                me.store.add(data);
                //创建对应bomItem类型的store
                var FixedBOMItemGridStore = Ext.data.StoreManager.getByKey('FixedBOMItemGridStore');
                var UnassignBOMItemGridStore = Ext.data.StoreManager.getByKey('UnassignBOMItemGridStore');
                var OptionalBOMItemGridStore = Ext.data.StoreManager.getByKey('OptionalBOMItemGridStore');
                //添加记录
                Ext.Array.each(data, function (record) {
                    if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem') {
                        UnassignBOMItemGridStore.add(record);
                        var UnassignBOMItemGrid = Ext.getCmp('UnassignBOMItemGrid');
                        UnassignBOMItemGrid.setVisible(true);
                    } else if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                        FixedBOMItemGridStore.add(record);
                        var FixedBOMItemGrid = Ext.getCmp('FixedBOMItemGrid');
                        FixedBOMItemGrid.setVisible(FixedBOMItemGridStore.getCount());
                    } else if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem') {
                        OptionalBOMItemGridStore.add(record);
                        var OptionalBOMItemGrid = Ext.getCmp('OptionalBOMItemGrid');
                        OptionalBOMItemGrid.setVisible(OptionalBOMItemGridStore.getCount());
                    }
                })
            }
        } else {//这是修改的代码操作
            var supStoreRecord = '';
            var supStore = Ext.data.StoreManager.getByKey('BomItem');
            for (var i = 0; i < supStore.getCount(); i++) {
                supStoreRecord = supStore.getAt(i);
                if (supStoreRecord.get('_id') == me.record.get('_id')) {
                    break;
                }
            }
            me.record.beginEdit();
            Ext.Object.each(data, function (key, value) {
                if (key === 'displayMaterial') {
                    /*var itemMaterial = {_id: displayMaterial['_id'], clazz: displayMaterial['clazz'], idReference: 'Material'};
                    me.record.set('itemMaterial', itemMaterial);
                    supStoreRecord.set('itemMaterial', itemMaterial);*/
                } else {
                    if (me.quantityType == 'Fix') {
                        if (key == 'qty') {
                            me.record.set('quantityDesc', undefined);
                            supStoreRecord.set('quantityDesc', undefined);
                        }
                        me.record.set(key, value);
                        supStoreRecord.set(key, value);
                    } else {
                        if (key == 'quantityDesc') {
                            me.record.set('qty', undefined);
                            supStoreRecord.set('qty', undefined);
                        }
                        me.record.set(key, value);
                        supStoreRecord.set(key, value);

                    }
                }
            });
            me.record.endEdit();
        }
        lm.hide();
        me.ownerCt.close();
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.tbar = me.tbar || Ext.create('Ext.toolbar.Toolbar', {
            hidden: !me.isShowTBar,
            items: [
                {
                    itemId: 'btnSave',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: function (comp) {
                        var tab = comp.ownerCt.ownerCt;
                        tab.saveHandler();
                    }
                }
            ]
        });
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
        var saveButton = me.child("toolbar").getComponent("btnSave");
        saveButton.setDisabled(false);
        var baseInfo = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.BomItemBaseInfo', {
            /*store: me.store,*/
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var constraints = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.Constraints', {
            //store: me.store,
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        //var decision = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.Decision');
        var bomItemRange = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.BomItemRange', {
            //store: me.store,
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var optionalMaterial = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.OptionalMaterial', {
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
