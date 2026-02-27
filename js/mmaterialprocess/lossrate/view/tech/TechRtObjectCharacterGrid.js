/**
 * Created by nan on 2021/6/18
 * 工艺rtObject匹配表
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.PathSelector'
])
Ext.define('CGP.mmaterialprocess.lossrate.view.tech.TechRtObjectCharacterGrid', {
    extend: 'CGP.mmaterialprocess.lossrate.view.SupGridWidthCRUD',
    alias: 'widget.techrtobjectcharactergrid',
    resourceName: i18n.getKey('RtObject') + i18n.getKey('character'),
    getValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me.store.getCount(); i++) {
            var record = me.store.getAt(i);
            result.push(record.getData());
        }
        return [{
            rtObjectCharacters: result,
            clazz: 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter'
        }]
    },
    setValue: function (data) {
        var me = this;
        if (data && data[0]) {
            me.rawData = data[0];
            me.store.proxy.data = data[0].rtObjectCharacters;
            me.store.load();
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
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
        me.store = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string'
                },
                {
                    name: 'attrJsonpath',
                    type: 'string'
                },
                {
                    name: 'regex',
                    type: 'string'
                },
                {
                    name: 'comparedValue',
                },
                {
                    name: 'matcherType',
                    type: 'string'
                }
            ],
            data: []
        });
        me.columns = [
            {
                text: i18n.getKey('description'),
                width: 200,
                dataIndex: 'description'
            },
            {
                text: i18n.getKey('匹配方式'),
                dataIndex: 'clazz',
                width: 200,
                renderer: function (value, mateData, recrod) {
                    if (value == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                        return i18n.getKey('属性名匹配');
                    } else if (value == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                        return i18n.getKey('属性值匹配');
                    }
                }
            },
            {
                text: i18n.getKey('匹配规则'),
                dataIndex: 'clazz',
                flex: 1,
                renderer: function (value, mateData, record) {
                    if (value == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                        if (Ext.isEmpty(record.get('regex'))) {
                            return '完全匹配属性名<br>' +
                                '属性名路径为：' + record.get('attrJsonpath');
                        } else {
                            return '正则表达式匹配属性名<br>' +
                                '正则表达式为:' + record.get('regex');
                        }
                    } else if (value == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                        var operator = record.get('matcherType');
                        var operatorName = '';
                        rtObjectAttributeValueMatcherType.forEach(function (item) {
                            if (item.value == operator) {
                                operatorName = item.display;
                            }
                        })
                        return '属性路径为：' + record.get('attrJsonpath') + '<br>属性值 ' + operatorName + ' ' + record.get('comparedValue');
                    }
                }
            }
        ];
        me.winConfig = {
            setValueHandler: function () {
                var win = this;
                var data = win.record.getData();
                if (data.regex) {
                    data.mappingType = 'regex';
                } else {
                    data.mappingType = 'accurate';
                }
                var form = win.getComponent('form');
                form.items.items.forEach(function (item) {
                    if (item.disabled == false) {
                        if (item.diySetValue) {
                            item.diySetValue(data[item.getName()]);
                        } else {
                            item.setValue(data[item.getName()]);
                        }
                    }
                })
            },
            formConfig: {
                defaults: {
                    margin: '5 25 5 25',
                    width: 450,
                    allowBlank: false
                },
                items: [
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
                                if (newValue == 'mappingType') {
                                    var mappingType = newValue.getValue();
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
                    /*
                    //以后处理object即各种类型的属性值
                                        {
                                            xtype: 'uxfieldcontainer',
                                            itemId: 'comparedValue',
                                            name: 'comparedValue',
                                            hidden: true,
                                            disabled: true,
                                            fieldLabel: i18n.getKey('对比值'),
                                        }
                    */
                ]
            }
        };
        me.callParent();

    }
})