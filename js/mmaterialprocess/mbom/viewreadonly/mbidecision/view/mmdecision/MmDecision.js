/**
 * Created by nan on 2019/3/21.
 *
 */
Ext.Loader.syncRequire([]);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.MmDecision', {
    extend: 'Ext.panel.Panel',
    layout: 'border',
    treePanel: null,
    record: null,
    treeNode: null,//树中的节点
    createOrEdit: 'create',
    controller: Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.controller.Controller'),
    title: i18n.getKey('material')+i18n.getKey('decision')+i18n.getKey('tree'),
    header:false,
    defaults: {
        split: true,
        hideCollapseTool: true
    },
    mask: null,
    initComponent: function () {
        var me = this;
        var infoTab = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.CenterPanel',{
            region: 'center',
            flex:1
        });
        var treePanel = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.Tree',{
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
