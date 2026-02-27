Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.SelectBomItemTypeWin', {
    extend: 'Ext.window.Window',
    modal: true,
    width: 450,
    height: 200,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.controller.Controller');
        me.title = i18n.getKey('select') + 'BomItem' + i18n.getKey('Type');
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
                    allowBlank:false,
                    fieldLabel: i18n.getKey('bomItem') + i18n.getKey('type'),
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {
                                name: '完备件',
                                value: 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem'
                            },
                            {
                                name: 'singleBomItem',
                                value: 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem'
                            },
                            {
                                name: 'multiBomItem',
                                value: 'com.qpp.qris.eds.domain.bomitem.MultiBOMItem'
                            }
                        ]
                    }),
                    displayField: 'name',
                    listeners: {
                        change: function (view, newValue, oldValue) {
                            var materialScope = view.ownerCt.getComponent('materialScope');
                            if (newValue == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                                materialScope.setVisible(false);
                                materialScope.setDisabled(true);
                                materialScope.reset();
                            } else {
                                materialScope.setVisible(true);
                                materialScope.setDisabled(false);

                            }
                        }
                    },
                    valueField: 'value',
                    queryMode: 'local'
                }, {
                    xtype: 'combo',
                    name: 'materialScope',
                    hidden: true,
                    itemId: 'materialScope',
                    width: 350,
                    editable: false,
                    allowBlank: false,
                    fieldLabel: i18n.getKey('type'),
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {
                                name: 'singleMaterialScope',
                                value: 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope'
                            },
                            {
                                name: 'multipleMaterialScope',
                                value: 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope'
                            },
                            {
                                name: 'decisionMaterialScope',
                                value: 'com.qpp.qris.eds.domain.materialScope.DecisionMaterialScope'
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
                    var bomItemType = form.getComponent('clazz').getValue();
                    var materialScopeType = form.getComponent('materialScope').getValue();
                    controller.editBomItem(me.store, me.record, me.editOrNew, bomItemType, selectTypeWin, materialScopeType, me.treePanel, me.oringinRecord);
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
