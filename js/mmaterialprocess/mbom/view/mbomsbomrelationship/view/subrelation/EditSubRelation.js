Ext.syncRequire(['CGP.mmaterialprocess.mbom.view.information.views.UxFieldContainer']);
Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.EditSubRelation', {
    extend: 'Ext.form.Panel',
    alias: 'widget.editSubRelation',
    header: false,
    defaultType: 'textfield',
    autoScroll: true,
    bodyPadding: 10,
    defaults: {
        labelAlign: 'top'
    },
    itemId: 'editSubRelation',

    initComponent: function () {
        var me = this;
        me.items = [{
            fieldLabel: i18n.getKey('description'),
            name: 'description',
            xtype: 'textarea',
            width: 450,
            //hidden: true,
            itemId: 'description'
        },Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.RelationTreePanel',{
            //width: 900,
            data: me.data,
            itemId: 'relationTree'
        })];


        me.callParent(arguments);
        if(me.editOrNew == 'edit'){
            me.refreshData(me.record.data);
        }

    },
    refreshData: function (data) {
        var me = this;
        Ext.Array.each(me.items.items, function (item) {
            if(item.itemId == 'relationTree'){
                item.setValue(data);
            }else{
                item.setValue(data[item.name]);
            }
        });

    },
    getValue: function(){
        var me = this;
        var data = {};
        data.description = me.getComponent('description').getValue();
        var relationShip = me.getComponent('relationTree').getValue();
        if(!relationShip){
            Ext.Msg.alert('提示','生产物料和销售物料不能为空！')
            return false;
        }
        data = Ext.Object.merge(data,relationShip);
        return data;
    }

});