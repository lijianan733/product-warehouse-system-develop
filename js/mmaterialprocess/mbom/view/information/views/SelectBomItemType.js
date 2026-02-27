/**
 * MMU只能创建固定件的bomItem
 */
Ext.define('CGP.mmaterialprocess.mbom.view.information.views.SelectBomItemType', {
    extend: 'Ext.window.Window',
    modal: true,
    layout: 'fit',
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.title = i18n.getKey('select') + 'BomItem' + i18n.getKey('Type');
        me.items = [{
            xtype: 'errorstrickform',
            border: false,
            width: 450,
            defaults: {
                margin: '5 25 10 25'
            },
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center'
            },
            items: [
                {
                    xtype: 'combo',
                    name: 'clazz',
                    itemId: 'clazz',
                    width: 350,
                    editable: false,
                    allowBlank: false,
                    fieldLabel: i18n.getKey('type'),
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
                            if (newValue == 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem' || newValue == 'com.qpp.qris.eds.domain.bomitem.MultiBOMItem') {
                                materialScope.setVisible(true);
                                materialScope.setDisabled(false);

                            } else {
                                materialScope.setVisible(false);
                                materialScope.reset();
                                materialScope.setDisabled(true);
                            }
                        },
                        /**
                         *渲染后,根据物料的clazz过滤store里面的配置,mmu只能添加完备件
                         */
                        afterrender: function () {
                            var me = this;
                            var win = me.ownerCt.ownerCt;
                            var materialClazz = win.materialData.clazz;
                            if (materialClazz == 'com.qpp.qris.eds.domain.material.MMU') {
                                me.store.filter(function (item) {
                                    return item.get('value') == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem';
                                })
                            }
                        }
                    },
                    valueField: 'value',
                    queryMode: 'local'
                },
                {
                    xtype: 'combo',
                    name: 'materialScope',
                    hidden: true,
                    itemId: 'materialScope',
                    width: 350,
                    editable: false,
                    disabled: true,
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
                    controller.editBomItem(me.store, me.record, me.editOrNew, me.materialData, bomItemType, selectTypeWin, materialScopeType);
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
