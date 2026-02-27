Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.EditSubRelationTab", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    itemId: 'editSubRelationTab',
    layout: 'fit',
    header: false,
    isReadOnly: false,
    initComponent: function () {
        var me = this;
        me.isReadOnly = JSGetQueryString('isReadOnly') == 'true';
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');
        var id = JSGetQueryString('id');
        me.title = i18n.getKey(me.editOrNew) + 'subRelation';
        me.recordId = id;
        me.tbar = [{
            xtype: 'button',
            text: i18n.getKey('save') + i18n.getKey('subRelation'),
            iconCls: 'icon_save',
            disabled: me.isReadOnly,
            itemId: 'saveBtn',
            handler: function () {
                var data = me.getValue();
                if (me.editOrNew == 'edit') {
                    Ext.Object.each(data, function (key, value) {
                        me.record.set(key, value);
                    })
                } else {
                    me.store.add(data);
                }
                me.close();
                me.close();
            }
        }];
        me.callParent(arguments);
        var mmtId = JSGetQueryString('mmtId');
        var editOrNew = JSGetQueryString('editOrNew');
        var version = parseInt(JSGetQueryString('version'));
        if (me.editOrNew == 'new') {
            me.refreshData(me.data, me.editOrNew)
        } else {
            //if
            me.refreshData(me.data, me.editOrNew);
        }

    },
    refreshData: function (data, editOrNew) {
        var me = this;
        me.data = data;
        me.addItem(data, editOrNew);
        var tbar = me.getDockedItems('toolbar[dock="top"]')[0];
        /*var saveBtn = tbar.getComponent('saveBtn');
        if (data && (data.state == 'RELEASE' || data.state == 'DEPRECATED')) {
            //编辑时，状态为该两项的不能编辑
            saveBtn.setDisabled(true);
        }*/
        if (me.editOrNew != 'new') {
            /*Ext.Array.each(me.items.items, function (item) {
                item.refreshData(data);
            });*/
        }

        //me.setActive(me.items.items[0]);

    },
    addItem: function (data, editOrNew) {
        var me = this;
        var subRelation = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.EditSubRelation', {
            record: me.record,
            itemId: 'editSubRelation',
            title: 'Smt&Mmt' + i18n.getKey('relationShip'),
            editOrNew: me.editOrNew,
            data: me.data
        });
        var impressionMaterials = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.ImpressionMaterials', {
            title: i18n.getKey('impressionMaterial'),
            editOrNew: me.editOrNew,
            record: me.record,
            itemId: 'impressionMaterials',
            data: me.data,
            isReadOnly: me.isReadOnly
        });
        me.add([subRelation, impressionMaterials]);
        me.setActiveTab(0);
    },
    getValue: function () {
        var me = this;
        var data = {};
        var subRelationComp = me.getComponent('editSubRelation');
        var impressionMaterialComp = me.getComponent('impressionMaterials');
        var subRelationValue = subRelationComp.getValue();
        var impressionMaterials = impressionMaterialComp.getValue();
        data = Ext.Object.merge(data, subRelationValue);
        data.impressionMaterials = impressionMaterials;
        return data;

    }
});
