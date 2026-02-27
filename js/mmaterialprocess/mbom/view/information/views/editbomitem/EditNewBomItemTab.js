Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material']);
Ext.define("CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditNewBomItemTab", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    itemId: 'editBomItemTab',
    header: false,
    layout: 'fit',
    isShowTBar: true,
    materialScopeId: null,
    isValid: function () {
        var me = this;
        var formTab = me.getComponent('bomItemBaseInfo');
        var optionalMaterialForm = me.getComponent('optionalMaterial');
        var bomItemRangeForm = me.getComponent('bomItemRange');
        if (formTab.isValid() == false) {
            me.setActiveTab(formTab);
            return false;
        }
        if (optionalMaterialForm) {
            if (optionalMaterialForm.isValid() == false) {
                me.setActiveTab(optionalMaterialForm);
                return false;
            }
        }
        if (bomItemRangeForm) {
            if (bomItemRangeForm.isValid() == false) {
                me.setActiveTab(bomItemRangeForm);
                return false;
            }
        }
        return true;
    },
    saveHandler: function () {
        var me = this;
        if (me.isValid()) {
            var data = me.getValues();
            var lm = me.setLoading();
            if (me.editOrNew == 'add') {//这是添加的代码操作
                var bomItemId = JSGetCommonKey(false);
                if (bomItemId) {
                    data._id = bomItemId.toString();
                    me.store.add(data);
                    //创建对应bomItem类型的store
                    var singleBOMItemGridStore = Ext.data.StoreManager.getByKey('singleBOMItemGridStore');
                    var multiBOMItemGridStore = Ext.data.StoreManager.getByKey('multiBOMItemGridStore');
                    //添加记录
                    Ext.Array.each(data, function (record) {
                        if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem') {
                            singleBOMItemGridStore.add(record);
                            var singleBOMItemGrid = Ext.getCmp('singleBOMItemGrid');
                            singleBOMItemGrid.setVisible(singleBOMItemGridStore.getCount());
                        } else if (record.clazz == 'com.qpp.qris.eds.domain.bomitem.MultiBOMItem') {
                            multiBOMItemGridStore.add(record);
                            var multiBOMItemGrid = Ext.getCmp('multiBOMItemGrid');
                            multiBOMItemGrid.setVisible(multiBOMItemGridStore.getCount());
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
        }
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
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('lastStep'),
                    iconCls: 'icon_previous_step',
                    hidden: Ext.isEmpty(me.selectTypeWin),
                    handler: function () {
                        me.editWin.destroy();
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
        me.callParent(arguments);
        if (me.editOrNew == 'add') {
            me.refreshData({});
        } else {
            me.refreshData(me.record.data);
        }
    },
    refreshData: function (data, isLeaf, parentId) {
        var me = this;
        me.materialScopeId = data.materialScope ? data.materialScope._id : null;
        me.data = data;
        data.isLeaf = isLeaf;
        if (!me.componentInit)
            me.addItem(data);
        me.setTitle(i18n.getKey('material') + ':' + data.name);
        if (!Ext.isEmpty(me.record)) {
            Ext.Array.each(me.items.items, function (item) {
                if (item.itemId == 'optionalMaterial') {
                    item.refreshData(me.record.get('materialScope'));
                } else {
                    item.refreshData(me.record.data);
                }
            });
        }
    },
    getValues: function () {
        var me = this;
        var formTab = me.getComponent('bomItemBaseInfo');
        var baseInfo = formTab.getValue();
        var constraint = me.getComponent('constraint');
        var data = {};
        data = Ext.Object.merge(data, baseInfo);
        data.constraints = constraint.getValue();

        if (data.clazz == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
            data.material = data.displayMaterial;
            data.material.idReference = data.material._id;
        } else {
            if (me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope') {
                var displayMaterial = data.displayMaterial;
                data.materialScope = {
                    clazz: 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope',
                    mm: {clazz: displayMaterial['clazz'], idReference: displayMaterial['_id']}
                }
            } else if (me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope') {
                var optionalMaterial = me.getComponent('optionalMaterial').getValue();
                data.materialScope = {
                    clazz: 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope'
                };
                data.materialScope = Ext.Object.merge(data.materialScope, optionalMaterial);
            } else if (me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.DecisionMaterialScope') {
                var mmDecision = me.getComponent('mmDecision').getValue();
                data.materialScope = {
                    clazz: 'com.qpp.qris.eds.domain.materialScope.DecisionMaterialScope',
                    scopes: mmDecision
                };
            }
            if (data.clazz == 'com.qpp.qris.eds.domain.bomitem.MultiBOMItem') {
                data.bomItemRange = me.getComponent('bomItemRange').getValue();
            } else if (data.clazz == 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem') {
            }
            data.materialScope._id = me.materialScopeId ? me.materialScopeId : JSGetCommonKey();
        }
        return data;
    },
    addItem: function (data) {
        var me = this;
        var saveButton = me.child("toolbar").getComponent("btnSave");
        saveButton.setDisabled(false);
        var baseInfo = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.BomItemBaseInfo', {
            record: me.record,
            rootVisible: me.rootVisible,
            materialScopeType: me.materialScopeType,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var constraints = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.Constraints', {
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var bomItemRange = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.BomItemRange', {
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var optionalMaterial = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.OptionalMaterial', {
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var decisionTree = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.MmDecision', {
            itemId: 'mmDecision'
        });
        var bomItemType = me.bomItemType.split('.').pop();
        var materialScopeType = '';
        if (Ext.isEmpty(bomItemType)) {
            bomItemType = data.clazz.split('.').pop();
        }
        if (bomItemType == 'CompleteMBomItem') {
            me.add([baseInfo, constraints]);
        } else if (bomItemType == 'SingleBOMItem') {
            materialScopeType = me.materialScopeType.split('.').pop();
            if (materialScopeType == 'DecisionMaterialScope') {
                me.add([baseInfo, decisionTree, constraints]);
            } else if (materialScopeType == 'MultipleMaterialScope') {
                me.add([baseInfo, optionalMaterial, constraints]);
            } else if (materialScopeType == 'SingleMaterialScope') {
                me.add([baseInfo, constraints]);
            }
        } else if (bomItemType == 'MultiBOMItem') {
            materialScopeType = me.materialScopeType.split('.').pop();
            if (materialScopeType == 'DecisionMaterialScope') {
                me.add([baseInfo, bomItemRange, decisionTree, constraints]);
            } else if (materialScopeType == 'MultipleMaterialScope') {
                me.add([baseInfo, bomItemRange, optionalMaterial, constraints]);
            } else if (materialScopeType == 'SingleMaterialScope') {
                me.add([baseInfo, bomItemRange, constraints]);
            }
        }
        me.componentInit = false;
    },
});
