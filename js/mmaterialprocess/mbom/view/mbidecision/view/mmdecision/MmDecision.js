/**
 * Created by nan on 2019/3/21.
 *
 */
Ext.Loader.syncRequire([]);
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.MmDecision', {
    extend: 'Ext.panel.Panel',
    layout: 'border',
    treePanel: null,
    record: null,
    treeNode: null,//树中的节点
    createOrEdit: 'create',
    controller: Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.controller.Controller'),
    title: i18n.getKey('material')+i18n.getKey('decision')+i18n.getKey('tree'),
    header:false,
    defaults: {
        split: true,
        hideCollapseTool: true
    },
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
       /* afterRender: function (view) {
            view.treePanel = view.ownerCt.getComponent('treePanel');
            view.mask.show();
        }*/
    },
    initComponent: function () {
        var me = this;
        var infoTab = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.CenterPanel',{
            region: 'center',
            flex:1
        });
        var treePanel = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.Tree',{
            region: 'west',
            width: 350
        });
        me.items = [
            infoTab,treePanel
        ];
        me.callParent();
    },
    refreshData: function (data, record) {
        var me = this;
        var type = data.type;
        me.data = data;
        //me.removeAll();
        /*if (!me.componentInit)
            me.addItem(data,record);*/
        //me.setTitle(i18n.getKey('material') + ':' + data.name);
        Ext.Array.each(me.items.items, function (item) {
            if(item.region == 'west'){
                item.refreshData(data,record);
            }
        });

        //me.setActive(me.items.items[0]);

    },
    getValue:function(){
        var me = this;
        var tree = me.getComponent('tree');
        return tree.getValue();
    }
});
