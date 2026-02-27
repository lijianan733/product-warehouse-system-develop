/**
 * Created by nan on 2021/6/18
 * 工序输入物料属性特征
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.PathSelectorByMMU'
])
Ext.define('CGP.mmaterialprocess.processinputdescription.view.ProcessMaterialAttributeCharacterGrid', {
    extend: 'Ext.ux.grid.GridWithCRUD',
    alias: 'widget.processmaterialattributecharactergrid',
    rawData: null,
    resourceName: i18n.getKey(''),
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
    },
    getValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me.store.getCount(); i++) {
            var record = me.store.getAt(i);
            result.push(record.getData());
        }
        return [{
            rtObjectCharacters: result,
            clazz: 'com.qpp.qris.eds.domain.loss.MMURtObjectCharacter'
        }];
    },
    setValue: function (data) {
        var me = this;
        me.rawData = data;
        if (me.rawData[0]) {
            me.store.proxy.data = me.rawData[0].rtObjectCharacters;
            me.store.load();
        }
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
                xtype: 'rownumberer',
                tdCls: 'vertical-middle',
            },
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
                        return i18n.getKey('输入物料spu属性名匹配');
                    } else if (value == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                        return i18n.getKey('输入物料spu属性值匹配');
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
                            return '正则表达式匹配属性<br>' +
                                '表达式：' + record.get('regex');
                        }
                    } else if (value == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                        var operator = record.get('matcherType');
                        var operatorName = '';
                        rtObjectAttributeValueMatcherType.forEach(function (item) {
                            if (item.value == operator) {
                                operatorName = item.display;
                            }
                        })
                        return '属性路径为：' + record.get('attrJsonpath') + '<br>' +
                            '属性值' + operatorName + record.get('comparedValue');
                    }
                }
            }
        ];
        me.winConfig = {
            setValueHandler: function () {
                var win = this;
                var data = win.record.getData();
                if (data.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                    if (data.regex) {
                        data.mappingType = 'regex';
                    } else {
                        data.mappingType = 'accurate';
                    }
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
                    allowBlank: false,
                    hidden: true,
                    disabled: true,
                },
                items: [
                    {
                        xtype: 'textfield',
                        itemId: 'description',
                        name: 'description',
                        hidden: false,
                        disabled: false,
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
                        hidden: false,
                        disabled: false,
                        value: 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter',
                        mapping: {
                            'common': ['description', 'clazz'],
                            'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter': [
                                'mappingType',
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
                                    display: i18n.getKey('匹配输入物料spu属性名')
                                },
                                {
                                    value: 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter',
                                    display: i18n.getKey('匹配输入物料spu属性值')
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
                        xtype: 'pathselectorbymmu',
                        itemId: 'attrJsonpath',
                        name: 'attrJsonpath',
                        hidden: false,
                        disabled: false,
                        fieldLabel: i18n.getKey('属性路径'),
                    },
                    {
                        xtype: 'textfield',
                        itemId: 'regex',
                        name: 'regex',
                        allowBlank: true,
                        fieldLabel: i18n.getKey('正则匹配规则'),
                    },
                    {
                        xtype: 'combo',
                        itemId: 'matcherType',
                        name: 'matcherType',
                        fieldLabel: i18n.getKey('对比运算符'),
                        editable: false,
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
                        fieldLabel: i18n.getKey('对比值'),
                    }
                ]
            }
        };
        me.bbar = {
            xtype: 'pagingtoolbar',
            store: me.store
        };
        me.callParent();
    }
})