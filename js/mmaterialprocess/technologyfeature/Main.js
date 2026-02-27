/**
 * Created by nan on 2019/4/23.
 * 工艺特征
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.umu.store.UMUStore',
    'CGP.mmaterialprocess.technologyfeature.view.TechFeatureForm',
    'CGP.mmaterialprocess.technologyfeature.view.TechRtObjectFeatureForm',
    'CGP.mmaterialprocess.technologyfeature.view.TechTypeFeatureForm'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.technologyfeature.controller.Controller');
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
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('technologyFeature'),
        block: 'mmaterialprocess/technologyfeature',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('add'),
                width: 100,
                menu: {
                    items: [
                        {
                            text: i18n.getKey('technologyFeature'),
                            itemId: 'tech',
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                controller.editFeature('com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter', grid, null);
                            }
                        },
                        {
                            text: i18n.getKey('techType') + i18n.getKey('character'),
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                controller.editFeature('com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter', grid, null);
                            }

                        },
                        {
                            text: i18n.getKey('techRtObjectFeature'),
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                controller.editFeature('com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter', grid, null);
                            }
                        }
                    ]
                },
                handler: function () {
                }
            }
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.technologyfeature.store.CharacterFeatureStore', {}),
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            editActionHandler: function (gridView, rowIndex, colIndex, a, b, record) {//编辑按钮的映射
                controller.editFeature(record.get('clazz'), gridView.ownerCt, record);
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id'
                },
                {
                    text: i18n.getKey('description'),
                    width: 200,
                    dataIndex: 'description',
                    renderer: function (value, mateData, record) {
                        if (record.get('clazz') == 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter') {
                            return record.raw.rtObjectCharacters[0].description;
                        } else {
                            return value;
                        }
                    }
                },
                {
                    text: i18n.getKey('type'),
                    width: 200,
                    dataIndex: 'codeOrId',
                    renderer: function (value, mateData, record) {
                        if (record.get('clazz') == 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter') {
                            var rtObjectCharacters = record.get('rtObjectCharacters')[0];
                            if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                                return i18n.getKey('rtObject属性名匹配');
                            } else if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                                return i18n.getKey('rtObject属性值匹配');
                            }
                        } else if (record.get('clazz') == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter') {
                            var codeOrId = record.get('codeOrId');
                            if (codeOrId == 'id') {
                                return '工艺编号匹配';
                            } else {
                                return '工艺代码匹配';
                            }
                        } else if (record.get('clazz') == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter') {
                            var scope = record.get('scope');
                            if (scope.clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope') {
                                return i18n.getKey('TechType代码匹配');
                            } else if (scope.clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope') {
                                return i18n.getKey('TechType编号匹配');
                            }
                        }
                    }
                },
                {
                    text: i18n.getKey('匹配规则'),
                    dataIndex: 'codeScope',
                    flex: 1,
                    renderer: function (value, mateData, record) {
                        var featureClazz = record.get('clazz');
                        if (featureClazz == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter') {
                            var value = record.get('codeScope');
                            var comparedValue = value.comparedValue;
                            var type = '';
                            if (record.get('codeOrId') == 'id') {
                                type = '工艺编号';
                            } else {
                                type = '工艺代码';
                            }
                            if (value.matcherType == 'IN') {
                                return type + '在以下范围:[' + comparedValue + ']';
                            } else {
                                return type + '不在以下范围:[' + comparedValue + ']';
                            }
                        } else if (featureClazz == 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter') {
                            var rtObjectCharacters = record.get('rtObjectCharacters')[0];
                            if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                                if (Ext.isEmpty(rtObjectCharacters['regex'])) {
                                    return '精确匹配属性名<br>' +
                                        '属性名路径为：' + rtObjectCharacters['attrJsonpath'];
                                } else {
                                    return '正则表达式匹配属性名<br>' +
                                        '正则表达式为:' + rtObjectCharacters['regex'];
                                }
                            } else if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                                var operator = rtObjectCharacters['matcherType'];
                                var operatorName = '';
                                rtObjectAttributeValueMatcherType.forEach(function (item) {
                                    if (item.value == operator) {
                                        operatorName = item.display;
                                    }
                                })
                                return '属性路径为：' + rtObjectCharacters['attrJsonpath'] + '<br>属性值 ' + operatorName + ' ' + rtObjectCharacters['comparedValue'];
                            }
                        } else if (featureClazz == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter') {
                            var value = record.get('scope');
                            var clazz = value.clazz;
                            if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope') {
                                return '该工艺属于' + 'TechType(' + value.techTypeId + '),<br>' +
                                    (value.excludes ? '且不能为如下工艺id:[' + value.excludes + ']' : '');
                            } else if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope') {
                                if (value.codeScope.matcherType == 'IN') {
                                    return '该工艺属于某个TechType,<br>该TechType的code或者id必须等于如下列表中某个值：[' + value.codeScope.comparedValue + ']';
                                } else if (value.scope.matcherType == 'NOT_IN') {
                                    return 't该工艺属于某个TechType,<br>该TechType的code或者id必须不等于如下列表中某个值：[' + value.codeScope.comparedValue + ']';
                                }
                            }
                        }
                    }
                }
            ]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    xtype: 'combo',
                    itemId: 'clazz',
                    name: 'clazz',
                    fieldLabel: i18n.getKey('type'),
                    editable: false,
                    valueField: 'value',
                    displayField: 'display',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['value', 'display'],
                        data: [
                            {
                                value: 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter',
                                display: i18n.getKey('technologyFeature'),
                            },
                            {
                                value: 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter',
                                display: i18n.getKey('techType') + i18n.getKey('character'),
                            },
                            {
                                value: 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter',
                                display: i18n.getKey('techRtObjectFeature'),
                            }
                        ]
                    }),
                },
            ]
        }
    });
})

