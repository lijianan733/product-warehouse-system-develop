Ext.define('CGP.mmaterialprocess.technology.view.SelectTechType', {
    extend: 'Ext.window.Window',
    modal: true,
    width: 450,
    height: 150,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.technology.controller.Controller');
        me.title = i18n.getKey('select') + 'tech' + i18n.getKey('Type');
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
                                name: 'techRouting',
                                value: 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem'
                            },
                            {
                                name: 'techType',
                                value: 'com.qpp.cgp.domain.bom.bomitem.OptionalBOMItem'
                            },
                            {
                                name: 'tech',
                                value: 'com.qpp.cgp.domain.bom.bomitem.UnassignBOMItem'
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
                    var type = form.getComponent('clazz').getValue();
                    controller.editBomItem(me.store, me.record, me.editOrNew, me.techData, type, selectTypeWin);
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
