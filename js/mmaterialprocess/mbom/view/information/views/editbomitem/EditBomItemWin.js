/*Ext.Loader.syncRequire(['Ext.ux.form.GridField',
    'CGP.mmaterialprocess.mbom.model.BomItem',
    'CGP.mmaterialprocess.mbom.override.NodeInterface',
    'CGP.mmaterialprocess.mbom.override.Model',
    'CGP.mmaterialprocess.mbom.model.Material',
    'CGP.mmaterialprocess.mbom.override.TreeStore']);*/
Ext.define('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditBomItemWin', {
    extend: 'Ext.window.Window',
    modal: true,
    layout: 'fit',
    constrain: true,
    maximizable: true,
    //maximized: true,
    width: 800,
    height: 600,
    bbar: {
        xtype: 'bottomtoolbar',
        saveBtnCfg: {
            handler: function (btn) {
                var win = btn.ownerCt.ownerCt;
                var tab = win.items.items[0];
                tab.saveHandler();
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey(me.editOrNew) + i18n.getKey("bomItem");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        if (Ext.isEmpty(me.materialScopeType)) {
            me.items = [Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditBomItemTab', {
                data: me.data,
                store: me.store,
                isShowTBar: false,
                record: me.record,
                rootVisible: me.rootVisible,
                bomItemType: me.bomItemType,
                selectTypeWin: me.selectTypeWin,
                materialData: me.materialData,
                rootNode: me.rootNode,
                editOrNew: me.editOrNew
            })];
        } else {
            me.items = [Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditNewBomItemTab', {
                data: me.data,
                store: me.store,
                editWin: me,
                isShowTBar: false,
                record: me.record,
                rootVisible: me.rootVisible,
                materialScopeType: me.materialScopeType,
                bomItemType: me.bomItemType,
                treePanel: me.treePanel,
                selectTypeWin: me.selectTypeWin,
                materialData: me.materialData,
                rootNode: me.rootNode,
                editOrNew: me.editOrNew
            })];
        }
        me.listeners = {
            close: function () {
                if (me.selectTypeWin) {
                    me.selectTypeWin.close();
                }
            }
        };
        me.callParent(arguments);
    }
})
