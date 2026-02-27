/**
 * Created by nan on 2021/11/24
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.processcharacter.view.PathSelector',
    'CGP.mmaterialprocess.character.config.Config'
])
Ext.define('CGP.mmaterialprocess.character.techcharacter.view.TechRtObjectFeatureForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.techrtobjectfeatureform',
    defaults: {
        margin: '5 25 5 45',
        width: 450,
        allowBlank: false
    },
    constructor: function () {
        var me = this;
        me.callParent(arguments);
    },
    diyGetValue: function () {
        var me = this;
        var result = [];
        var data = me.getValue();
        result.push(data);
        return {
            _id: data._id,
            description: data.description,
            rtObjectCharacters: result,
            clazz: 'com.qpp.qris.eds.domain.process.character.v2.TechRtObjectCharacterV2'
        }
    },
    diySetValue: function (data) {
        var me = this;
        if (data && data?.rtObjectCharacter?.length > 0) {
            data.rtObjectCharacters[0]._id = data._id
            data.rtObjectCharacters[0].description = data.description;
            var formData = data.rtObjectCharacters[0];
            if (formData.regex) {
                formData.mappingType = 'regex';
            } else {
                formData.mappingType = 'accurate';
            }
            me.items.items.forEach(function (item) {
                if (item.disabled == false) {
                    if (item.diySetValue) {
                        item.diySetValue(formData[item.getName()]);
                    } else {
                        item.setValue(formData[item.getName()]);
                    }
                }
            })
        }
    },
    initComponent: function () {
        var me = this;
        var rtObjectAttributeValueMatcherType = CGP.mmaterialprocess.character.config.Config.rtObjectAttributeValueMatcherType;
        me.items = [
            {
                xtype: 'textfield',
                itemId: '_id',
                name: '_id',
                allowBlank: true,
                hidden: true,
                fieldLabel: i18n.getKey('_id')
            },
            {
                xtype: 'textfield',
                itemId: 'description',
                name: 'description',
                fieldLabel: i18n.getKey('description')
            },
            {
                xtype: 'combo',
                itemId: 'clazz',
                name: 'clazz',
                editable: false,
                fieldLabel: i18n.getKey('匹配方式'),
                valueField: 'value',
                displayField: 'display',
                value: 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter',
                mapping: {
                    'common': ['description', 'clazz'],
                    'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter': [
                        'mappingType'
                    ],
                    'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter': [
                        'attrJsonpath',
                        'comparedValue',
                        'matcherType'
                    ]
                },
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter',
                            display: i18n.getKey('以属性名匹配')
                        },
                        {
                            value: 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter',
                            display: i18n.getKey('以属性值匹配')
                        }
                    ]
                }),
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var form = combo.ownerCt;
                        for (var i = 0; i < form.items.items.length; i++) {
                            var item = form.items.items[i];
                            if (Ext.Array.contains(combo.mapping['common'], item.getItemId())) {

                            } else if (Ext.Array.contains(combo.mapping[newValue], item.getItemId())) {
                                item.show();
                                item.setDisabled(false);
                            } else {
                                item.hide();
                                item.setDisabled(true);
                            }
                        }
                        if (newValue == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                            var mappingType = form.getComponent('mappingType').getValue();
                            var regex = form.getComponent('regex');
                            var attrJsonpath = form.getComponent('attrJsonpath');
                            if (mappingType == 'regex') {
                                regex.show();
                                regex.setDisabled(false);
                                attrJsonpath.hide();
                                attrJsonpath.setDisabled(true);
                            } else if (mappingType == 'accurate') {
                                attrJsonpath.show();
                                attrJsonpath.setDisabled(false);
                                regex.hide();
                                regex.setDisabled(true);
                            }
                        }
                    }
                }
            },
            {
                xtype: 'combo',
                itemId: 'mappingType',
                name: 'mappingType',
                fieldLabel: i18n.getKey('属性名匹配模式'),
                editable: false,
                valueField: 'value',
                displayField: 'display',
                value: 'accurate',
                hidden: false,
                disabled: false,
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: 'accurate',
                            display: i18n.getKey('精确匹配')
                        },
                        {
                            value: 'regex',
                            display: i18n.getKey('正则匹配')
                        }
                    ]
                }),
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var form = combo.ownerCt;
                        var regex = form.getComponent('regex');
                        var attrJsonpath = form.getComponent('attrJsonpath');
                        if (newValue == 'accurate') {
                            attrJsonpath.show();
                            attrJsonpath.setDisabled(false);
                            regex.hide();
                            regex.setDisabled(true);
                        } else {
                            regex.show();
                            regex.setDisabled(false);
                            attrJsonpath.hide();
                            attrJsonpath.setDisabled(true);
                        }
                    }
                }
            },
            {
                xtype: 'pathselector',
                itemId: 'attrJsonpath',
                name: 'attrJsonpath',
                fieldLabel: i18n.getKey('属性路径'),
            },
            {
                xtype: 'textfield',
                itemId: 'regex',
                name: 'regex',
                allowBlank: true,
                hidden: true,
                disabled: true,
                fieldLabel: i18n.getKey('正则匹配规则'),
                tipInfo: '不填表示精确匹配属性,有值表示按照指定规则匹配属性名'
            },
            {
                xtype: 'combo',
                itemId: 'matcherType',
                name: 'matcherType',
                fieldLabel: i18n.getKey('匹配操作'),
                editable: false,
                hidden: true,
                disabled: true,
                valueField: 'value',
                displayField: 'display',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'display'],
                    data: rtObjectAttributeValueMatcherType
                }),
            },
            {
                xtype: 'textarea',
                itemId: 'comparedValue',
                name: 'comparedValue',
                hidden: true,
                disabled: true,
                tipInfo: '注意不同配置操作下所需数据结构',
                fieldLabel: i18n.getKey('对比值'),
            },
        ];
        me.callParent();
    }
})
