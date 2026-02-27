/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.view.AddMMdecisionWin', {
    extend: 'Ext.window.Window',
    title: i18n.getKey('add') + i18n.getKey('new') + i18n.getKey('node'),
    constrain: true,
    modal: true,
    width: 700,
    height: '70%',
    layout: 'fit',
    treePanel: null,
    treeNodeId: null,
    treeNode: null,
    record: null,
    clazz: null,
    initComponent: function () {
        var me = this;
        me.items = [Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.InfoTab', {
            header: false,
            itemId: 'form',
            materialScopeType: me.materialScopeType,
            clazz: me.clazz,
            data: {},
            editWin: me,
            treeNode: me.treeNode,
            store: me.treePanel.getStore,
            record: null,
            treePanel: me.treePanel,
            rootVisible: false,
            selectTypeWin: null,
            materialData: null,
            rootNode: null,
            editOrNew: 'add'
        })];
        /*me.bbar = [
            '->',
            {
                xtype: 'button',
                iconCls: 'icon_save',
                itemId: 'save',
                text: i18n.getKey('save'),
                handler: function (view) {
                    var win = view.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var data = form.getValues();
                        var controller = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.controller.Controller');
                        controller.addMMDecision(data, win.treePanel, win);
                    }

                }
            },
            {
                xtype: 'button',
                iconCls: 'icon_cancel',
                itemId: 'cancel',
                text: i18n.getKey('cancel'),
                handler: function (view) {
                    var win = view.ownerCt.ownerCt;
                    win.close();
                }
            }

        ];*/
        me.callParent();
    }
});
