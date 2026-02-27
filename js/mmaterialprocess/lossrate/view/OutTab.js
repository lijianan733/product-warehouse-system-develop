/**
 * Created by nan on 2021/6/18
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.BaseInfoForm',
    'CGP.mmaterialprocess.lossrate.view.tech.TechCharacterTab',
    'CGP.mmaterialprocess.lossrate.view.process.ProcessCharacterTab',
    'CGP.mmaterialprocess.lossrate.view.workingunit.WorkingUnitCharacterTab',
    'CGP.mmaterialprocess.lossrate.model.ProcessLossDescriptionModel'
])
Ext.define('CGP.mmaterialprocess.lossrate.view.OutTab', {
    extend: 'Ext.tab.Panel',
    recordId: null,
    id: 'outTab',
    tbar: [
/*
        '->',
*/
        {
            xtype: 'button',
            text: i18n.getKey('save'),
            iconCls: 'icon_save',
            handler: function (btn) {
                var me = this;
                var outTab = btn.ownerCt.ownerCt;
                if (outTab.isValid()) {
                    var data = outTab.getValue();
                    var controller = Ext.create('CGP.mmaterialprocess.lossrate.controller.Controller');
                    controller.saveConfig(data, outTab);
                    console.log(data);

                }
            }
        }
    ],
    isValid: function () {
        var me = this;
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.isValid() == false) {
                isValid = false;
                me.setActiveTab(item);
                break;
            }
        }
        return isValid;
    },
    getValue: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            result = Ext.Object.merge(result, item.getValue());
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            item.setValue(data);
        }
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'baseinfoform',
                itemId: 'baseInfoForm',
                title: i18n.getKey('base') + i18n.getKey('info')
            },
            {
                xtype: 'techcharactertab',
                itemId: 'techCharacterTab',
                title: i18n.getKey('technology') + i18n.getKey('character')
            },
            {
                xtype: 'workingunitcharactertab',
                itemId: 'WorkingUnitCharacterTab',
                title: i18n.getKey('工作单元') + i18n.getKey('character')
            },
            {
                xtype: 'processcharactertab',
                itemId: 'processCharacterTab',
                title: i18n.getKey('process') + i18n.getKey('character')
            },
        ];
        me.callParent();
    },
    listeners: {
        afterrender: function () {
            var me = this;
            if (me.recordId) {
                CGP.mmaterialprocess.lossrate.model.ProcessLossDescriptionModel.load(me.recordId, {
                    scope: this,
                    failure: function (record, operation) {
                        //do something if the load failed
                    },
                    success: function (record, operation) {
                        console.log(record.getData());
                        me.setValue(record.getData());

                    },
                    callback: function (record, operation) {
                        //do something whether the load succeeded or failed
                    }
                })
            }
        }
    }
})