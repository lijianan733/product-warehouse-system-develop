/**
 * Created by nan on 2019/5/6.
 */
Ext.Loader.syncRequire([
    'CGP.common.valueExV3.ValueExComponentColumn',
    'CGP.common.valueExV3.ValueExField',
    'CGP.mmaterialprocess.uprocessinstance.model.UProcessInstanceModel'
])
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
                    var controller = Ext.create('CGP.mmaterialprocess.uprocessinstance.controller.Controller');
                    controller.saveValue(tab);
                }
            }
        ]
    });
    var baseInfoForm = Ext.create('CGP.mmaterialprocess.uprocessinstance.view.BaseInfoForm', {
        title: i18n.getKey('baseInfo'),
        itemId: 'baseInfoForm'
    });
    var inputGrid = Ext.create('CGP.mmaterialprocess.uprocessinstance.view.InputGrid', {
        title: i18n.getKey('输入物料'),
    });
    var outputGrid = Ext.create('CGP.mmaterialprocess.uprocessinstance.view.OutputGrid', {
        title: i18n.getKey('输出物料'),
    });
    var preProcessInstancesGrid = Ext.create('CGP.mmaterialprocess.uprocessinstance.view.PreProcessInstancesGrid', {
        title: i18n.getKey('前工序'),
    });
    tab.add([baseInfoForm, inputGrid, outputGrid, preProcessInstancesGrid]);
    tab.setActiveTab(0);
    page.add(tab);
    if (tab.recordId) {
        Ext.create('CGP.mmaterialprocess.uprocessinstance.store.UProcessInstanceStore', {
            autoLoad: true,
            params: {
                filter: Ext.JSON.encode([{
                    name: '_id',
                    type: 'string',
                    value: recordId
                }])
            },
            listeners: {
                load: function (store, records, success) {
                    for (var i = 0; i < tab.items.items.length; i++) {
                        var item = tab.items.items[i];
                        item.setValue(records[0].getData());
                        //设置只读
                        var toolbar = tab.getDockedItems('toolbar[dock="top"]')[0];
                        toolbar.items.items[0].setDisabled(true);
                        item.setReadOnly(true);
                    }
                }
            }
        });
    }
})
