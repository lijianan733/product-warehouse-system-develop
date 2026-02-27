Ext.define("CGP.mmaterialprocess.mbomrttype.view.information.InfoTabs",{
    extend: "Ext.tab.Panel",
    alias: 'widget.rttypeinfo',
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    layout: 'fit',

    initComponent: function(){
        var me = this;
        me.title  = i18n.getKey("information");
        var controller = Ext.create('CGP.mmaterialprocess.mbomrttype.controller.Controller');
        me.tbar = Ext.create('Ext.toolbar.Toolbar', {
            items: [{
                itemId: 'btnSave',
                text: i18n.getKey('save'),
                disabled :true,
                iconCls: 'icon_save',
                handler: function(comp){
                    var tab = comp.ownerCt.ownerCt;
                    var baseInfo = tab.getComponent('baseInfo');
                    var rtAttributeDef = tab.getComponent('rtAttributeDef');
                    var treePanel = tab.ownerCt.getComponent('rtTypeTree');
                    var data = baseInfo.getValues();
                    data.clazz = 'com.qpp.cgp.domain.bom.attribute.RtType';
                    if(data.parentId === 'root'){
                        data.parentId = null;
                    };
                    data.attributesToRtTypes = rtAttributeDef.getValue();
                    controller.saveRtType(data,treePanel);
                }
            }]
        });

        me.callParent(arguments);
    },
    refreshData: function (record) {
        var me = this;
        if (!me.componentInit)
            me.addItem();
        me.recordId = record.get('id');
        me.setTitle(i18n.getKey('information') + ':' + record.get('name'));
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(record);
        });

        me.setActive(me.items.items[0]);

    },
    addItem: function(){
        var me = this;
        var saveButton = me.child("toolbar").getComponent("btnSave");
        saveButton.setDisabled(false);
        var baseInfo = Ext.create('CGP.mmaterialprocess.mbomrttype.view.information.BaseInfo');
        var allAttributeStore = Ext.create('CGP.mmaterialprocess.mbomrttype.store.AllAttribute');
        var attribute = Ext.create('CGP.mmaterialprocess.mbomrttype.view.information.attribute.Attribute',{
            allAttributeStore: allAttributeStore
        });
        var rtAttributeDef = Ext.create('CGP.mmaterialprocess.mbomrttype.view.information.attribute.RtAttributeDef');
        me.add([baseInfo, rtAttributeDef]);

        me.componentInit = true;
    }
})