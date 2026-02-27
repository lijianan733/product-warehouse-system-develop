/**
 * @Description:
 * @author nan
 * @date 2023/4/18
 */
Ext.define('CGP.mmaterialprocess.character.config.Config', {
    statics: {
        rtObjectAttributeValueMatcherType: [
            {
                value: 'EQUALS',
                display: '='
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
                display: '在以下范围'
            },
            {
                value: 'NOT_IN',
                display: '不在以下范围'
            }, {
                value: 'REGEX',
                display: '正则'
            }, {
                value: 'SUBSET_OF',
                display: '子集'
            }, {
                value: 'NONE_OF',
                display: '非子集'
            }, {
                value: 'SIZE',
                display: '数组大小'
            }, {
                value: 'EMPTY',
                display: '是否为空'
            },
        ],
        compareType: [
            {
                value: 'IN',
                display: '在以下范围'
            },
            {
                value: 'NOT_IN',
                display: '不在以下范围'
            }
        ],
        //工作单元的列信息
        workingUnitCharacterColumn: [
            {
                text: i18n.getKey('id'),
                width: 200,
                dataIndex: '_id',
            },
            {
                text: i18n.getKey('description'),
                width: 200,
                dataIndex: 'description',
                renderer: function (value, mateData, record) {
                    return value || record.get('characters')[0].description;
                }
            },
            {
                text: i18n.getKey('匹配规则'),
                dataIndex: 'scope',
                flex: 1,
                renderer: function (value, mateData, record) {
                    if (record.get('clazz') == 'com.qpp.qris.eds.domain.process.character.v2.DeviceDescriptionV2') {
                        var character = record.get('characters')[0];
                        var comparedValue = character.scope.comparedValue;
                        var matcherType = character.scope.matcherType;
                        if (matcherType == 'IN') {
                            return '机台代码在以下范围:[' + comparedValue + ']';
                        } else {
                            return '机台代码不在以下范围:[' + comparedValue + ']';
                        }
                    } else {
                        var isMannual = record.get('isMannual');
                        if (isMannual) {
                            return '人工操作';
                        } else {
                            return '非人工操作';
                        }
                    }
                }
            }
        ],
        techCharacterColumn: [
            {
                text: i18n.getKey('id'),
                dataIndex: '_id',
            },
            {
                text: i18n.getKey('description'),
                width: 200,
                dataIndex: 'description',
                renderer: function (value, mateData, record) {
                    if (record.get('clazz') == 'com.qpp.qris.eds.domain.process.character.v2.TechRtObjectCharacterV2') {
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
                    if (record.get('clazz') == 'com.qpp.qris.eds.domain.process.character.v2.TechRtObjectCharacterV2') {
                        var rtObjectCharacters = record.get('rtObjectCharacters')[0];
                        if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                            return i18n.getKey('rtObject特征 (属性名匹配)');
                        } else if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                            return i18n.getKey('rtObject特征 (属性值匹配)');
                        }
                    } else if (record.get('clazz') == 'com.qpp.qris.eds.domain.process.character.v2.LiteralTechCharacterV2') {
                        var codeOrId = record.get('codeOrId');
                        if (codeOrId == 'id') {
                            return '工艺特征 (编号匹配)';
                        } else {
                            return '工艺特征 (代码匹配）';
                        }
                    } else if (record.get('clazz') == 'com.qpp.qris.eds.domain.process.character.v2.LiteralTechTypeCharacterV2') {
                        var scope = record.get('scope');
                        if (scope.clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope') {
                            return i18n.getKey('TechType特征 (代码匹配)');
                        } else if (scope.clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope') {
                            return i18n.getKey('TechType特征 (编号匹配)');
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
                    var rtObjectAttributeValueMatcherType = CGP.mmaterialprocess.character.config.Config.rtObjectAttributeValueMatcherType;
                    var template = new Ext.XTemplate(
                        '<a href="javascript:gotoConfigHandler(\'{recordId}\',\'{recordType}\',\'{fieldName}\')"' +
                        'style="color: blue;">{name}</a>'
                    );
                    if (featureClazz == 'com.qpp.qris.eds.domain.process.character.v2.LiteralTechCharacterV2') {
                        var value = record.get('codeScope');
                        var comparedValue = value.comparedValue;
                        var type = '';
                        if (record.get('codeOrId') == 'id') {
                            type = '工艺编号';
                        } else {
                            type = '工艺代码';
                        }
                        var arr = [];
                        comparedValue.map(function (item) {
                            var fieldName = (type == '工艺编号' ? '_id' : 'code');
                            arr.push(template.apply({
                                name: item,
                                recordId: item,
                                recordType: type,
                                fieldName: fieldName,
                            }));
                        });
                        if (value.matcherType == 'IN') {
                            return type + '在以下范围:[' + arr.toString() + ']';
                        } else {
                            return type + '不在以下范围:[' + arr.toString() + ']';
                        }
                    } else if (featureClazz == 'com.qpp.qris.eds.domain.process.character.v2.TechRtObjectCharacterV2') {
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
                    } else if (featureClazz == 'com.qpp.qris.eds.domain.process.character.v2.LiteralTechTypeCharacterV2') {
                        var value = record.get('scope');
                        var clazz = value.clazz;
                        if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope') {
                            var str1 = template.apply({
                                name: value.techTypeId,
                                recordId: value.techTypeId,
                                recordType: '工艺编号',
                                fieldName: '_id',
                            });
                            var arr = [];
                            value.excludes.map(function (item) {
                                arr.push(template.apply({
                                    name: item,
                                    recordId: item,
                                    recordType: '工艺编号',
                                    fieldName: '_id',
                                }));
                            });
                            return '该工艺属于' + 'TechType(' + str1 + '),<br>' +
                                (value.excludes ? '且不能为如下工艺编号:[' + arr.toString() + ']' : '');
                        } else if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope') {
                            var arr = [];
                            value.codeScope.comparedValue.map(function (item) {
                                arr.push(template.apply({
                                    name: item,
                                    recordId: item,
                                    recordType: '工艺代码',
                                    fieldName: 'code',
                                }));
                            });
                            if (value.codeScope.matcherType == 'IN') {
                                return '该工艺属于某个TechType,<br>该TechType的code必须等于如下列表中某个值：[' + arr.toString() + ']';
                            } else if (value.scope.matcherType == 'NOT_IN') {
                                return 't该工艺属于某个TechType,<br>该TechType的code必须不等于如下列表中某个值：[' + arr.toString() + ']';
                            }
                        }
                    }
                }
            }
        ],
        processInfoCharacterColumn: [

            {
                xtype: 'atagcolumn',
                text: i18n.getKey('id'),
                width: 200,
                dataIndex: '_id',
                clickHandler: function (value, mateData, record) {
                    var clazz = record.get('clazz');
                    JSOpen({
                        id: 'processcharacterpage',
                        url: path + 'partials/mmaterialprocess/character/processcharacter/main.html' +
                            '?_id=' + value + '&clazz=' + clazz,
                        title: i18n.getKey('工序信息特征'),
                        refresh: true
                    })
                }
            },
            {
                text: i18n.getKey('description'),
                width: 200,
                dataIndex: 'description',
                renderer: function (value, mateData, record) {
                    return value;
                }
            },
            {
                text: i18n.getKey('type'),
                width: 200,
                dataIndex: 'clazz',
                flex: 1,
                renderer: function (value, mateData, record) {
                    var obj = {
                        'com.qpp.qris.eds.domain.process.character.v2.ProcessInputDescriptionV2': i18n.getKey('inputMaterial') + i18n.getKey('character'),
                        'com.qpp.qris.eds.domain.process.character.v2.ImpressionColorRangeDescription': i18n.getKey('排版用色特征配置'),
                        'com.qpp.qris.eds.domain.process.character.v2.ImpressionLargeInkDescription': i18n.getKey('排版墨位特征配置')
                    }
                    return obj[value];
                }
            },

        ]
    }
}, function () {
    //脱离具体实例，不需要额外配置
    window.gotoConfigHandler = function (recordId, type, fieldName) {
        if (type == '工艺编号' || type == '工艺代码') {
            JSOpen({
                id: 'technologypage',
                url: path + `partials/mmaterialprocess/technology/main.html?${fieldName}=` + recordId,
                title: i18n.getKey('工艺'),
                refresh: true
            })
        } else if (type == '') {
        }
    }
})