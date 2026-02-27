Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material']);
Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.InfoTab", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    header: false,

    initComponent: function () {
        var me = this;
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.controller.Controller');
        me.listeners = {
            tabchange: function (comp, newTab) {

            }
        };
        me.callParent(arguments);
        if (me.editOrNew == 'add') {
            me.refreshData({});
        }
    },
    refreshData: function (data, isLeaf, parentId) {
        var me = this;
        var type = data.type;
        me.data = data;
        if (!me.componentInit)
            me.addItem(data);
        me.setTitle(data.name);
        if (!Ext.isEmpty(me.record)) {
            Ext.Array.each(me.items.items, function (item) {
                if (item.itemId == 'info') {
                    item.refreshData(me.data);
                } else {
                    item.refreshData(me.record.get('scope'));
                }
            });
        }
        //me.setActive(me.items.items[0]);

    },
    getValues: function () {
        var me = this;
        var formTab = me.getComponent('info');
        var baseInfo = formTab.getValues();
        //var constraint = me.getComponent('constraint');
        var data = {};
        data = Ext.Object.merge(data, baseInfo);
        //data.constraints = constraint.getValue();
        if (formTab.isValid()) {
            if (data.clazz == 'com.qpp.qris.eds.domain.decisionNode.MMNode') {
                if (me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope') {
                    data.scope = {
                        clazz: 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope'
                    };
                    var optionalMaterial = me.getComponent('optionalMaterial').getValue();
                    data.scope = Ext.Object.merge(data.scope, optionalMaterial);
                }
            }
            return data;
        }
    },
    addItem: function (data) {
        var me = this;
        var materialScopeType = '';
        if (!Ext.Object.isEmpty(data)) {
            if (!Ext.isEmpty(data.scope)) {
                materialScopeType = Ext.isEmpty(data.scope.clazz) ? '' : data.scope.clazz;
                me.materialScopeType = materialScopeType;
            }
        } else {
            materialScopeType = me.materialScopeType;
        }
        var baseInfo = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.view.Information', {
            /*store: me.store,*/
            record: me.record,
            itemId: 'info',
            clazz: me.clazz,
            rootVisible: me.rootVisible,
            materialScopeType: materialScopeType,
            bomItemType: me.bomItemType,
            mmDecisionType: me.clazz,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });

        var optionalMaterial = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.view.OptionalMaterial', {
            //store: me.store,
            record: me.record,
            itemId: 'optionalMaterial',
            rootVisible: me.rootVisible,
            bomItemType: me.bomItemType,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        });
        var clazz = '';
        if (Ext.Object.isEmpty(me.data)) {
            clazz = me.clazz.split('.').pop();
        } else {
            clazz = me.data.clazz.split('.').pop();
        }
        if (clazz == 'MMNode') {
            if (materialScopeType == 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope') {
                me.add([baseInfo, optionalMaterial]);
            } else {
                me.add([baseInfo]);
            }
        } else if (clazz == 'MMCondition') {
            me.add([baseInfo]);
        }
        me.componentInit = true;
    }
});
