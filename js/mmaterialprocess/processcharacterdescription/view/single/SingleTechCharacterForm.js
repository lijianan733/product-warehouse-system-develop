/**
 * Created by nan on 2021/7/21
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.tech.TechCharacterGrid',
    'CGP.mmaterialprocess.lossrate.view.tech.TechRtObjectCharacterGrid',
    'CGP.mmaterialprocess.lossrate.view.tech.TechTypeCharacterGrid',
    'CGP.mmaterialprocess.processcharacterdescription.model.ProcessCharacterDescriptionModel',
    'CGP.mmaterialprocess.processcharacterdescription.view.OutFieldSet',
    'CGP.common.commoncomp.MBomMaterialSelectField',
    'CGP.mmaterialprocess.processcharacterdescription.view.InputInfoGridField'
])
Ext.define('CGP.mmaterialprocess.processcharacterdescription.view.single.SingleTechCharacterForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    autoScroll: true,
    frame: false,
    border: false,
    layout: 'anchor',
    rawData: null,
    readOnly: false,
    defaults: {
        padding: 10,
        allowBlank: true,
    },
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
                    console.log(data);
                }
            }
        }
    ],
    recordId: null,
    getValue: function () {
        var me = this;
        var result = {
            characters: [
                {
                    clazz: "com.qpp.qris.eds.domain.dbom.characters.SingleProcessTechCharacter",
                    techCharacters: []
                }
            ]
        };
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.xtype == 'outfieldset') {
                var data = item.getValue();
                result.characters[0].techCharacters = result.characters[0].techCharacters.concat(data);
            } else {
                var data = null;
                if (item.diyGetValue) {
                    data = item.diyGetValue();
                } else {
                    data = item.getValue();
                }
                result[item.getName()] = data;
            }
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        me.rawData = data;
        var techRtObjectCharacterGridData = [];
        var techCharacterGridData = [];
        var techTypeCharacterGridData = [];
        var techRtObjectCharacter = me.getComponent('techRtObjectCharacter');
        var techCharacter = me.getComponent('techCharacter');
        var techTypeCharacter = me.getComponent('techTypeCharacter');
        var _id = me.getComponent('_id');
        var description = me.getComponent('description');
        var descriptionInputs = me.getComponent('descriptionInputs');
        //重新组配置数据
        for (var i = 0; i < data.characters[0].techCharacters.length; i++) {
            var item = data.characters[0].techCharacters[i];
            if (item.clazz == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter') {
                techCharacterGridData.push(item);
            } else if (item.clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter') {
                techRtObjectCharacterGridData.push(item);
            } else if (item.clazz == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter') {
                techTypeCharacterGridData.push(item);
            }
        }
        techRtObjectCharacter.setValue(techRtObjectCharacterGridData);
        techCharacter.setValue(techCharacterGridData);
        techTypeCharacter.setValue(techTypeCharacterGridData);
        _id.setValue(data['_id']);
        description.setValue(data['description']);
        descriptionInputs.setSubmitValue(data['descriptionInputs']);
    },
    initComponent: function () {
        var me = this;
        var MMUStore = Ext.create('CGP.mmaterialprocess.mbom.store.MMaterial');
        me.items = [
            {
                xtype: 'textarea',
                width: 450,
                fieldLabel: i18n.getKey('description'),
                name: 'description',
                itemId: 'description',
                allowBlank: false,
            },
            {
                xtype: 'textfield',
                hidden: true,
                fieldLabel: i18n.getKey('_id'),
                name: '_id',
                itemId: '_id'
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('clazz'),
                name: 'clazz',
                hidden: true,
                itemId: 'clazz',
                value: 'com.qpp.qris.eds.domain.dbom.process.SingleProcessDescription'
            },
            {
                xtype: 'inputinfogridgield',
                name: 'descriptionInputs',
                itemId: 'descriptionInputs',
                width: 450,
                minHeight: 100,
            },
            {
                xtype: 'outfieldset',
                title: i18n.getKey('technology') + i18n.getKey('character'),
                itemId: 'techCharacter',
                items: [
                    {
                        xtype: 'techcharactergrid',
                        itemId: 'techCharacterGrid',
                        isReadOnly: me.readOnly,
                        header: false,
                        title: i18n.getKey('technology') + i18n.getKey('character')
                    }
                ]
            },
            {
                xtype: 'outfieldset',
                title: i18n.getKey('techType') + i18n.getKey('character'),
                itemId: 'techTypeCharacter',
                items: [
                    {
                        xtype: 'techtypecharactergrid',
                        itemId: 'techTypeCharacterGrid',
                        isReadOnly: me.readOnly,
                        header: false,
                        title: i18n.getKey('techType') + i18n.getKey('character')
                    }
                ]
            },
            {
                xtype: 'outfieldset',
                title: i18n.getKey('technology') + i18n.getKey('RtObject') + i18n.getKey('character'),
                itemId: 'techRtObjectCharacter',
                items: [
                    {
                        xtype: 'techrtobjectcharactergrid',
                        itemId: 'techRtObjectCharacterGrid',
                        isReadOnly: me.readOnly,
                        header: false,
                        title: i18n.getKey('technology') + i18n.getKey('RtObject') + i18n.getKey('character')
                    }
                ],
            },
        ];
        me.callParent();
    },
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
        }
    }
})