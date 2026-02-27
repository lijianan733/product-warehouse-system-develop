/**
 * Created by nan on 2021/7/26
 * multi工序特征匹配
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processcharacterdescription.model.ProcessCharacterDescriptionModel',
    'CGP.mmaterialprocess.processcharacterdescription.view.OutFieldSet',
    'CGP.common.commoncomp.MBomMaterialSelectField',
    'CGP.mmaterialprocess.processcharacterdescription.view.multi.InfoFrom',
    'CGP.mmaterialprocess.processcharacterdescription.view.multi.TreeTechCharacterPanel',
    'CGP.mmaterialprocess.processcharacterdescription.view.multi.ArrayTechCharacterForm'
])
Ext.define('CGP.mmaterialprocess.processcharacterdescription.view.multi.OutTab', {
    extend: 'Ext.tab.Panel',
    recordId: null,
    tbar: [
        {
            xtype: 'button',
            text: i18n.getKey('save'),
            iconCls: 'icon_save',
            handler: function (btn) {
                var form = btn.ownerCt.ownerCt;
                if (form.isValid()) {
                    var data = form.getValue();
                    var controller = Ext.create('CGP.mmaterialprocess.processcharacterdescription.controller.Controller');
                    controller.saveConfig(data, form);
                }
            }
        }
    ],
    listeners: {
        afterrender: function () {
            var me = this;
            if (me.recordId) {
                CGP.mmaterialprocess.processcharacterdescription.model.ProcessCharacterDescriptionModel.load(me.recordId, {
                    scope: this,
                    failure: function (record, operation) {
                        //do something if the load failed
                    },
                    success: function (record, operation) {
                        me.setValue(record.raw);
                        //do something if the load succeeded
                    },
                    callback: function (record, operation) {
                        //do something whether the load succeeded or failed
                    }
                });
            }
        },
    },
    getValue: function () {
        var me = this;
        var result = {
            characters: []
        };
        var infoFormData = me.getComponent('baseInfo').getValue();
        var treeTechCharacterPanelData = me.getComponent('treeTechCharacterPanel').getValue();
        var arrayTechCharacterPanelData = me.getComponent('arrayTechCharacterPanel').getValue();
        result = Ext.Object.merge(result, infoFormData);
        if (treeTechCharacterPanelData) {
            result.characters.push(treeTechCharacterPanelData);
        }
        if (arrayTechCharacterPanelData) {
            result.characters = result.characters.concat(arrayTechCharacterPanelData);
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            me.items.items[i].setValue(data);
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            if (me.items.items[i].isValid() == false) {
                isValid = false;
                me.setActiveTab(me.items.items[i]);
                break;
            }
        }
        return isValid;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'infoform',
                title: i18n.getKey('baseInfo'),
                itemId: 'baseInfo'
            },
            {
                xtype: 'treetechcharacterpanel',
                itemId: 'treeTechCharacterPanel',
                title: i18n.getKey('树状结构数据')
            },
            {
                xtype: 'arraytechcharacterform',
                itemId: 'arrayTechCharacterPanel',
                title: i18n.getKey('数组结构数据')
            }
        ];
        me.callParent();
    }
})