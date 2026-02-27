/**
 * Created by nan on 2021/11/24
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.PathSelector'
])
Ext.define('CGP.mmaterialprocess.technologyfeature.view.TechRtObjectFeatureForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.techrtobjectfeatureform',
    defaults: {
        margin: '5 25 5 45',
        width: 450,
        allowBlank: false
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
            clazz: 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter'
        }
    },
    diySetValue: function (data) {
        var me = this;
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
    },
    initComponent: function () {
        var me = this;
        var rtObjectAttributeValueMatcherType = [
            {
                value: 'EQUALS',
                display: '=='
            }, {
                value: 'NOT_EQUALS',
                display: '!='
            }, {
                value: 'LESS_THAN',
                display: '<'
            }, {
                value: 'LESS_EQUAL_THAN',
                display: '<='
            }, {
                value: 'GREATER_THAN',
                display: '>'
            }, {
                value: 'GREATER_EQUAL_THAN',
                display: '>='
            }, {
                value: 'IN',
                display: 'in'
            }, {
                value: 'NOT_IN',
                display: 'not_in'
            }, {
                value: 'REGEX',
                display: 'regex'
            }, {
                value: 'SUBSET_OF',
                display: 'SUBSET_OF'
            }, {
                value: 'NONE_OF',
                display: 'NONE_OF'
            }, {
                value: 'SIZE',
                display: 'SIZE'
            }, {
                value: 'EMPTY',
                display: 'EMPTY'
            },
        ];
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
                fieldLabel: i18n.getKey('type'),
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
                            display: i18n.getKey('属性名匹配')
                        },
                        {
                            value: 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter',
                            display: i18n.getKey('属性值匹配')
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
                            } else {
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
                fieldLabel: i18n.getKey('对比运算符'),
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
                xtype: 'combo',
                itemId: 'matcherType',
                name: 'matcherType',
                fieldLabel: i18n.getKey('对比运算符'),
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
                fieldLabel: i18n.getKey('对比值'),
            },
        ];
        me.callParent(arguments);
    }
})
