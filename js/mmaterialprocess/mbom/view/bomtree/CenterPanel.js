Ext.Loader.syncRequire([]);
Ext.define('CGP.mmaterialprocess.mbom.view.bomtree.CenterPanel', {
    extend: 'Ext.panel.Panel',
    layout: 'fit',
    treePanel: null,
    record: null,
    treeNode: null,//树中的节点
    createOrEdit: 'create',
    controller: Ext.create('CGP.mmaterialprocess.mbom.view.bomtree.controller.Controller'),
    title: false,
    header: false,
    /*tbar: {
     hidden: true,
     items: [
     {
     xtype: 'button',
     iconCls: 'icon_save',
     itemId: 'btnSave',
     text: i18n.getKey('save'),
     handler: function (view) {
     var centerPanel = view.ownerCt.ownerCt;
     var centerTabPanel = centerPanel.getComponent('centerTabPanel');
     var data = centerTabPanel.getValues();
     if (data) {
     centerPanel.controller.saveCenterPanel(data, centerPanel, centerPanel.treePanel)
     }
     }
     }
     ]
     },*/
    mask: null,
    listeners: {
        /*afterRender: function (view) {
         view.treePanel = view.ownerCt.getComponent('treePanel');
         view.mask.show();
         }*/
    },
    initComponent: function () {
        var me = this;
        me.items = [

        ];
        me.callParent();
    },

    refreshData: function (data, record,node) {
        var me = this;
        var type = data.type;
        me.data = data;
        me.removeAll();
        if (!me.componentInit)
            me.addItem(data, record,node);
        //me.setTitle(i18n.getKey('material') + ':' + data.name);
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(data, record);
        });

        me.setActive(me.items.items[0]);

    },
    addItem: function (data, record,node) {
        var me = this;
        /*var saveButton = me.child("toolbar").getComponent("btnSave");
         saveButton.setDisabled(false);*/
        var clazz = data.clazz;
        var materialId = JSGetQueryString('materialId');
        var mainController = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        var nodeType = {
            'com.qpp.qris.eds.domain.material.MMType': 'materialType',
            'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.material.MMU': 'materialSpu',
            'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.bomitem.MultiBOMItem': 'newBomItem',
            'com.qpp.qris.eds.domain.bomitem.SingleBOMItem': 'newBomItem',
            'com.qpp.qris.eds.domain.decisionNode.MBICondition': 'mbiDecision',
            'com.qpp.qris.eds.domain.decisionNode.MBINode': 'mbiDecision',
            'com.qpp.qris.eds.domain.decisionNode.MMNode': 'mmDecision',
            'com.qpp.qris.eds.domain.decisionNode.MMCondition': 'mmDecision'
        };
        var tbar = [{
            xtype: 'button',
            text: i18n.getKey('save'),
            iconCls: 'icon_save',
            itemId: 'btnSave',
            handler: function(){
                var infoTab = this.ownerCt.ownerCt;
                var idRealArray = node.get('_id').split('-');
                var nodePath = idRealArray.slice(1).join('/');
                var resultData = infoTab.getValues();
                resultData._id = data._id;
                //console.log(resultData);
                if(node.data.root){
                    CGP.mmaterialprocess.mbom.model.MaterialDetail.load(me.data._id, {
                        scope: this,
                        failure: function (record, operation) {
                        },
                        success: function (record, operation) {
                            //获取到最新的bomItem决策树数据
                            me.data.bomItemDecisions = record.raw.bomItemDecisions;
                            if (Ext.isEmpty(resultData.parent)) {
                                delete resultData.parent;
                            } else {
                                data.parent = {
                                    _id: data.parentId,
                                    idReference: 'Material',
                                    clazz: 'com.qpp.qris.eds.domain.material.MMType'
                                }
                            }
                                var resultData = Ext.Object.merge(me.data, resultData);
                            mainController.updateMaterial(resultData, me.BomTree, me.BomTree);

                        },
                        callback: function (record, operation) {
                        }
                    });
                }else{
                    me.controller.saveBomTreeNode(resultData,nodePath, materialId,me.BomTree,record,nodeType[clazz])
                }
            }
        }];
        if (nodeType[clazz] == 'materialType' || nodeType[clazz] == 'materialSpu') {
            var materialTab = Ext.create('CGP.mmaterialprocess.mbom.view.InfoTab', {
                BomTree: me.BomTree
            });
            me.add(materialTab);
        } else if (nodeType[clazz] == 'newBomItem') {
            var newBomItemTab = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.EditBomItemTab',{
                data: data,
                itemId: 'bomItemInfoTab',
                record: record,
                centerPanel: me,
                treePanel: me.BomTree,
                rootVisible: false,
                materialScopeType: data.materialScope ? data.materialScope.clazz : '',
                bomItemType: me.data.clazz,
                selectTypeWin: null,
                materialData: null,
                rootNode: null,
                editOrNew: 'modify',
                tbar: tbar
            });
            me.add(newBomItemTab)
        } else if (nodeType[clazz] == 'bomItem') {
            var bomItemTab = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditBomItemTab', {
                BomTree: me.BomTree,
                rootNode: {
                    _id: 'root',
                    name: 'root'
                },
                record: record,
                rootVisible: false,
                bomItemType: data.clazz,
                selectTypeWin: null,
                materialData: null,
                editOrNew: 'modify',
                tbar: tbar

            });
            me.add(bomItemTab)
        } else if (nodeType[clazz] == 'mmDecision') {
            var mmDecisionTab = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.InfoTab', {
                data: data,
                itemId: 'bomItemInfoTab',
                record: record,
                centerPanel: me,
                treePanel: me.BomTree,
                rootVisible: false,
                bomItemType: me.data.clazz,
                selectTypeWin: null,
                materialData: null,
                rootNode: null,
                editOrNew: 'modify',
                tbar: tbar
            });
            me.add(mmDecisionTab);
        } else if (nodeType[clazz] == 'mbiDecision') {
            var mbiDecision = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.MbiDecisionTab',{
                data: data,
                itemId: 'bomItemInfoTab',
                store: me.store,
                record: record,
                centerPanel: me,
                treePanel: me.BomTree,
                rootVisible: false,
                bomItemType: me.data.clazz,
                selectTypeWin: null,
                materialData: null,
                rootNode: null,
                editOrNew: 'modify',
                tbar: tbar
            });
            me.add(mbiDecision);
        }
        me.componentInit = false;
    }
});
