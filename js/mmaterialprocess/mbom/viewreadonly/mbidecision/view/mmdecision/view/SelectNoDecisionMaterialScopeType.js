Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.view.SelectNoDecisionMaterialScopeType',{
   extend: 'Ext.window.Window',
    modal: true,
    width: 450,
    height: 150,
    initComponent: function(){
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.title = i18n.getKey('关联物料');
        me.items = [{
            xtype: 'form',
            border: false,
            padding: '20 20 0 20',
            items: [
                {
                    xtype: 'combo',
                    name: 'clazz',
                    itemId: 'clazz',
                    width: 350,
                    editable: false,
                    fieldLabel: i18n.getKey('type'),
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {
                                name: '单选',
                                value: 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope'
                            },
                            {
                                name: '多选',
                                value: 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope'
                            }
                        ]
                    }),
                    displayField: 'name',
                    valueField: 'value',
                    queryMode: 'local'
                }
            ]
        }];
        me.bbar = ['->', {
            xtype: 'button',
            text: i18n.getKey('nextStep'),
            handler: function (comp) {
                var selectTypeWin = this.ownerCt.ownerCt;
                var form = selectTypeWin.down('form');
                if (form.isValid()) {
                    var materialScopeType = form.getComponent('clazz').getValue();
                    var win = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.view.AddMMdecisionWin', {
                        treePanel: me.treePanel,
                        treeNodeId: me.treeNodeId,
                        materialScopeType: materialScopeType,
                        treeNode: me.treeNode,
                        clazz: 'com.qpp.qris.eds.domain.decisionNode.MMNode'
                    });
                    win.show();
                    me.close();
                }
            }
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            handler: function (comp) {
                comp.ownerCt.ownerCt.close();
            }
        }];
        me.callParent(arguments);
    }

});
