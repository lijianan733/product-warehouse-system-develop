Ext.Loader.syncRequire(['CGP.common.valueExV3.ValueExComponentColumn', 'CGP.common.valueExV3.ValueExField'])
Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.edit", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    layout: 'fit',
    header: false,
    isReadOnly: false,
    listeners: {
        tabchange: function (comp) {
            var toolbar = comp.getDockedItems('toolbar[dock="top"]')[0]
            if (this.getActiveTab().itemId == 'editSubRelationTab') {
                toolbar.setVisible(false);
            } else {
                toolbar.setVisible(true);
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.isReadOnly = JSGetQueryString('isReadOnly') == 'true';
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');
        var id = JSGetQueryString('id');
        me.recordId = id;
        me.tbar = [{
            xtype: 'button',
            text: i18n.getKey('save'),
            iconCls: 'icon_save',
            disabled: me.isReadOnly,
            id: 'saveBtn',
            itemId: 'saveBtn',
            handler: function () {
                var data = me.getValue();
                var baseInfo = me.getComponent('baseInfo');
                if (baseInfo.isValid()) {
                    if (!Ext.isEmpty(me.recordId)) {
                        controller.modifyRecord(data, me.recordId, 'PUT', me)
                    } else {
                        controller.modifyRecord(data, '', 'POST', me)
                    }
                }
            }
        }/*,{
            xtype: 'button',
            text: i18n.getKey('copy'),
            iconCls: 'icon_save',
            itemId: 'copyBtn',
            handler: function (copyBtn) {
                var saveBtn = copyBtn.ownerCt.getComponent('saveBtn');
                var data = me.getValue();
                copyBtn.setDisabled(true);
                saveBtn.setDisabled(false);
                var baseInfo = me.getComponent('baseInfo');
                var stateComp = baseInfo.getComponent('state');
                var idComp = baseInfo.getComponent('id');
                me.recordId = null;
                stateComp.setValue('DEBUG');
                idComp.setValue('');
                delete data._id;
            }
        }*/];
        me.callParent(arguments);
        var mmtId = JSGetQueryString('mmtId');
        var editOrNew = JSGetQueryString('editOrNew');
        var version = parseInt(JSGetQueryString('version'));
        if (id) {
            controller.showInfo(me, id);
        } else {
            //if
            me.refreshData({smtId: JSGetQueryString('smtId'), mmtId: mmtId, version: version}, editOrNew);
        }

    },
    refreshData: function (data, editOrNew, edit) {
        var me = this;
        var type = data.type;
        me.componentRelations = data.componentRelations;
        me.data = data;
        me.addItem(data, editOrNew);
        var tbar = me.getDockedItems('toolbar[dock="top"]')[0];
        var saveBtn = tbar.getComponent('saveBtn');
        if (data && (data.state == 'RELEASE' || data.state == 'DEPRECATED')) {
            //编辑时，状态为该两项的不能编辑
            saveBtn.setDisabled(true);
        }
        me.setTitle(i18n.getKey('material') + ':' + data.name);
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(data);

        });

        //me.setActive(me.items.items[0]);

    },
    addItem: function (data, editOrNew) {
        var me = this;
        console.log(data);
        var baseInfo = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.BaseInfo', {
            isReadOnly: me.isReadOnly,
            editOrNew: editOrNew
        });
        var contextVariables = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.ContextVariables', {
            isReadOnly: me.isReadOnly,
        });
        var subRelations = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.SubRelations', {
            itemId: 'subRelations',
            isReadOnly: me.isReadOnly,
            data: data
        });
        var SMTAndMMTRelationshipGrid = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.SMTAndMMTRelationshipGrid', {
            itemId: 'SMTAndMMTRelationshipGrid',
            isReadOnly: me.isReadOnly,
            title: i18n.getKey('SMTAndMMTRelationship'),
            data: data
        });
        me.add([baseInfo, contextVariables, subRelations, SMTAndMMTRelationshipGrid]);
        me.setActiveTab(0);
    },
    getValue: function () {
        var me = this;
        var data = {};
        var baseInfo = me.getComponent('baseInfo').getValue();
        var contextVariables = me.getComponent('contextVariables').getValues();
        var subRelations = me.getComponent('subRelations').getValue();
        var componentRelations = me.getComponent('SMTAndMMTRelationshipGrid').getValue();
        data.contextVariables = contextVariables.contextVariables;
        data.componentRelations = me.data.componentRelations;
        data.subRelations = subRelations;
        data.componentRelations = componentRelations;
        data = Ext.Object.merge(data, baseInfo);
        return data;

    }
});
