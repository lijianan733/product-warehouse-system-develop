Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material']);
Ext.define("CGP.mmaterialprocess.mbom.view.mbidecision.view.EditBomItemTab", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    itemId: 'editBomItemTab',
    header: false,
    layout: 'fit',
    materialScopeId: null,
    initComponent: function () {
        var me = this;
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.controller.Controller');
        if (Ext.isEmpty(me.tbar)) {
            me.tbar = Ext.create('Ext.toolbar.Toolbar', {
                items: [
                    {
                        itemId: 'btnSave',
                        text: i18n.getKey('save'),
                        iconCls: 'icon_save',
                        handler: function (comp) {
                            var formTab = me.getComponent('bomItemBaseInfo');
                            var baseInfo = formTab.getValue();
                            var bomItemRange = me.getComponent('bomItemRange');
                            var constraint = me.getComponent('constraint');
                            var optionalMaterialPanel = me.getComponent('optionalMaterial');
                            if (!formTab.isValid()) {
                                me.setActiveTab(formTab);
                                return;
                            } else if (bomItemRange && !bomItemRange.isValid()) {
                                me.setActiveTab(bomItemRange);
                                return;
                            } else if (optionalMaterialPanel && !optionalMaterialPanel.isValid()) {
                                me.setActiveTab(optionalMaterialPanel);
                                return;
                            }
                            var data = {};
                            data = Ext.Object.merge(data, baseInfo);
                            data.constraints = constraint.getValue();
                            data.materialLoss = {
                                lossBase: data.lossBase,
                                lossRatio: data.lossRatio,
                                minLoss: data.minLoss
                            };
                            delete data.lossBase;
                            delete data.lossRatio;
                            delete data.minLoss;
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
                                if (data.materialScope) {//固定件无该字段
                                    data.materialScope._id = me.materialScopeId || JSGetCommonKey();
                                }
                            }
                            if (formTab.isValid()) {
                                var lm = me.setLoading();


                                if (me.editOrNew == 'add') {//这是添加的代码操作
                                    var callback = function (key) {
                                        var bomItemId = key;
                                        data._id = bomItemId.toString();
                                        controller.addNewTreeNode(data, me.treePanel, me.editWin);
                                    };
                                    JSGetCommonKey(true, callback);
                                    me.ownerCt.close();
                                } else {//这是修改的代码操作
                                    data._id = me.record.getId();
                                    controller.saveBomItem(data, me.centerPanel, me.treePanel, me.record);
                                }
                                lm.hide();
                                //}
                                //var data = {};

                            }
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
        }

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
        }
    },
    refreshData: function (data, isLeaf, parentId) {
        var me = this;
        var type = data.type;
        me.data = data;
        data.isLeaf = isLeaf;
        me.materialScopeId = data.materialScope ? data.materialScope._id : JSGetCommonKey();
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
        //me.setActive(me.items.items[0]);

    },
    getValues: function () {
        var me = this;
        var formTab = me.getComponent('bomItemBaseInfo');
        var baseInfo = formTab.getValue();
        var constraint = me.getComponent('constraint');
        var bomItemRange = me.getComponent('bomItemRange');
        var optionalMaterialPanel = me.getComponent('optionalMaterial');
        if (!formTab.isValid()) {
            me.setActiveTab(formTab);
            return;
        } else if (bomItemRange && !bomItemRange.isValid()) {
            me.setActiveTab(bomItemRange);
            return;
        } else if (optionalMaterialPanel && !optionalMaterialPanel.isValid()) {
            me.setActiveTab(optionalMaterialPanel);
            return;
        }
        var data = {};
        data = Ext.Object.merge(data, baseInfo);
        data.constraints = constraint.getValue();
        data.materialLoss = {
            lossBase: data.lossBase,
            lossRatio: data.lossRatio,
            minLoss: data.minLoss
        };
        delete data.lossBase;
        delete data.lossRatio;
        delete data.minLoss;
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
        if (formTab.isValid()) {
            data._id = me.record.getId();
            return data;
        }
    },
    addItem: function (data) {
        var me = this;
        var saveButton = me.child("toolbar").getComponent("btnSave");
        saveButton.setDisabled(false);
        var baseInfo = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.BomItemBaseInfo', {
            /*store: me.store,*/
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
            //store: me.store,
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        //var decision = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.Decision');
        var bomItemRange = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.BomItemRange', {
            //store: me.store,
            record: me.record,
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var optionalMaterial = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.OptionalMaterial', {
            //store: me.store,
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
    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
});
