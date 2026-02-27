/**
 * Created by nan on 2019/5/6.
 */
Ext.Loader.syncRequire(['CGP.common.valueExV3.ValueExComponentColumn', 'CGP.common.valueExV3.ValueExField'])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var recordId = JSGetQueryString('id');
    var createOrEdit = recordId ? 'edit' : 'create';
    var tab = Ext.create('Ext.tab.Panel', {
        createOrEdit: createOrEdit,
        recordId: recordId,
        record: null,
        header: false,
        tbar: [
            {
                xtype: 'button',
                iconCls: 'icon_save',
                text: i18n.getKey('save'),
                handler: function (btn) {
                    var tab = btn.ownerCt.ownerCt;
                    var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
                    controller.saveValue(tab);
                }
            }
        ],
        listeners: {
            afterrender: function (tab) {
                if (tab.recordId) {
                    var store = Ext.create('CGP.mmaterialprocess.mbommapping.store.MaterialMappingStore', {
                        params: {
                            filter: Ext.JSON.encode([{
                                name: '_id',
                                type: 'string',
                                value: tab.recordId
                            }])
                        },
                        listeners: {
                            load: function (store, records) {
                                var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
                                controller.setValue(tab, records[0].getData());
                                tab.record = records[0];
                            }
                        }
                    });
                }
            }
        }
    });
    var form = Ext.create('CGP.mmaterialprocess.mbommapping.view.BaseInfoForm');
    var mappingGrid = Ext.create('CGP.mmaterialprocess.mbommapping.view.MappingGrid');
    var contextVariablesGrid = Ext.create('CGP.mmaterialprocess.mbommapping.view.ContextVariablesGrid');
    tab.add([form, mappingGrid, contextVariablesGrid]);
    tab.on('beforetabchange', function (thisTab, newPanel, oldPanel) {
        /*       if (oldPanel && oldPanel.itemId == 'baseInfoForm' && oldPanel.isValid()) {
           //可以切换选项卡时，说明mmtId和smtId已经确定了
           //将这两个上下文保存在window中
           //window.attrMappingOperatorContext: null,//该类型的valueEx中可以使用的上下文
           // window.mbiMappingOperatorContext: null,//另外4中类型中可以使用的上下文
           var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
           var baseForm = thisTab.getComponent('baseInfoForm');
           var mmtId = baseForm.getComponent('mmtId').selectedRecords[0].getId();
           var smtId = baseForm.getComponent('smtId').selectedRecords[0].getId();
           controller.getAttributeValueOperatorContext(mmtId, smtId);
           controller.getBomItemOperatorContext(mmtId, smtId);
           return true;
       }*/
        if (oldPanel && oldPanel.itemId == 'baseInfoForm' && !oldPanel.isValid()) {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('基础信息必须完整后，才能继续编辑映射'));
            return false;
        }
    });
    tab.setActiveTab(0);
    page.add(tab);
})
