/*Ext.Loader.syncRequire(['Ext.ux.form.GridField',
    'CGP.mmaterialprocess.mbom.model.BomItem',
    'CGP.mmaterialprocess.mbom.override.NodeInterface',
    'CGP.mmaterialprocess.mbom.override.Model',
    'CGP.mmaterialprocess.mbom.model.Material',
    'CGP.mmaterialprocess.mbom.override.TreeStore']);*/
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.EditBomItemWin', {
    extend: 'Ext.window.Window',
    modal: true,
    layout: 'fit',
    maximizable: true,
    //maximized: true,
    width: 800,
    height: 600,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey(me.editOrNew) + i18n.getKey("bomItem");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        if(Ext.isEmpty(me.materialScopeType)){
            me.items = [Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.EditBomItemTab', {
                data: me.data,
                store: me.store,
                record: me.record,
                rootVisible: me.rootVisible,
                bomItemType: me.bomItemType,
                selectTypeWin: me.selectTypeWin,
                materialData: me.materialData,
                rootNode: me.rootNode,
                editOrNew: me.editOrNew
            })];
        }else{
            me.items = [Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.EditNewBomItemTab', {
                data: me.data,
                store: me.store,
                editWin: me,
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
            'afterrender': function (window) {

            },
            close: function () {
                if (me.selectTypeWin) {
                    me.selectTypeWin.close();
                }
            }
        };
        me.callParent(arguments);
        /* me.form = me.down('form');
 //me.add(contrains);
         if (me.record) {
             me.form.on('afterrender', function () {
                 //抽出需要使用到uxtreecomhaspaging的组件字段
                 var optionalMaterialsValue = me.record.data.optionalMaterials;
                 var itemMaterialValue = me.record.data.itemMaterial;
                 delete me.record.data.optionalMaterials;
                 delete me.record.data.itemMaterial;
                 me.form.loadRecord(me.record);
                 me.record.data.optionalMaterials = optionalMaterialsValue;
                 me.record.data.itemMaterial = itemMaterialValue;
                 if (optionalMaterialsValue) {
                     me.form.getComponent('optionalMaterials').setInitialValue(optionalMaterialsValue);
                 }
                 if (itemMaterialValue) {
                     me.form.getComponent('displayMaterial').setInitialValue(itemMaterialValue);
                 }
                 var range = me.form.getComponent('range');
                 if (range) {
                     range.setValue(me.record.get('range'));
                 }
             });
             *//* var itemMaterialId = me.record.get('itemMaterial').id;
             Ext.getCmp('displayMaterial').setValue(itemMaterialId);*//*
        }*/
    }
})
;
