/**
 * Created by shirley on 2021/06/24.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processefficiency.model.ProcessEfficiencyModel',
    'CGP.mmaterialprocess.technologyfeature.model.CharacterFeatureModel',
    'CGP.mmaterialprocess.technologyfeature.store.CharacterFeatureStore',
    'CGP.mmaterialprocess.workingunitfeature.model.WorkingUnitFeatureModel',
    'CGP.mmaterialprocess.workingunitfeature.store.WorkingUnitFeatureStore',
    'CGP.mmaterialprocess.processefficiencyfeature.store.ProcessEfficiencyFeatureStore',
    'CGP.mmaterialprocess.processefficiencyfeature.model.ProcessEfficiencyFeatureModel',
    'CGP.mmaterialprocess.processefficiency.view.ProcessEfficiencyField'
]);
Ext.onReady(function () {
    var characterFeatureStore = Ext.create('Ext.data.Store', {
        model: 'CGP.mmaterialprocess.technologyfeature.model.CharacterFeatureModel',
        proxy: {
            type: 'memory'
        },
        data: [],
        autoLoad: false
    })
    var WorkingUnitFeatureStore = Ext.create('Ext.data.Store', {
        model: 'CGP.mmaterialprocess.workingunitfeature.model.WorkingUnitFeatureModel',
        proxy: {
            type: 'memory'
        },
        data: [],
        autoLoad: false
    });
    var ProcessEfficiencyFeatureStore = Ext.create('Ext.data.Store', {
        model: 'CGP.mmaterialprocess.processefficiencyfeature.model.ProcessEfficiencyFeatureModel',
        proxy: {
            type: 'memory'
        },
        data: [],
        autoLoad: false
    });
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
    var page = Ext.widget({
        xtype: 'uxeditpage',
        block: 'mmaterialprocess/processefficiency',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.processefficiency.model.ProcessEfficiencyModel',
            remoteCfg: false,
            columnCount: 1,
            useForEach: true,
            isValidForItems: true,
            fieldDefaults: {
                width: 400,
                labelAlign: 'left',
            },
            defaults: {
                margin: '0 25 5 25'
            },
            items: [
                {
                    xtype: 'textfield',
                    itemId: '_id',
                    name: '_id',
                    hidden: true,
                    allowBlank: true,
                    fieldLabel: i18n.getKey('_id')
                },
                {
                    xtype: 'textfield',
                    itemId: 'description',
                    name: 'description',
                    fieldLabel: i18n.getKey('description')
                },
                {
                    xtype: 'textfield',
                    itemId: 'clazz',
                    name: 'clazz',
                    hidden: true,
                    value: 'com.qpp.qris.eds.domain.efficiency.ProcessEfficiencyDescription',
                    fieldLabel: i18n.getKey('clazz')
                },
                {
                    xtype: 'processefficiencyfield',
                    itemId: 'processEfficiency',
                    name: 'processEfficiency',
                    labelAlign: 'top',
                    width: 900,
                    labelStyle: "display:none",
                    labelWidth: 0,
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'techCharacters',
                    itemId: 'techCharacters',
                    allowBlank: true,
                    labelAlign: 'top',
                    fieldLabel: i18n.getKey('technologyFeature'),
                    width: 950,
                    autoScroll: true,
                    maxHeight: 350,
                    minHeight: 100,
                    winTitle: i18n.getKey('technologyFeature'),
                    dataWindowCfg: {
                        width: 950
                    },
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                autoLoad: true,
                                clazz: 'CGP.mmaterialprocess.technologyfeature.store.CharacterFeatureStore',
                            },
                        },
                        filterCfg: {
                            header: false,
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('id'),
                                    isLike: false,
                                    itemId: '_id',
                                },
                                {
                                    name: 'description',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('description'),
                                    itemId: 'description'
                                }
                            ]
                        }
                    },
                    gridConfig: {
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: characterFeatureStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: characterFeatureStore,
                            emptyMsg: i18n.getKey('noData')
                        },
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: '_id',
                                xtype: 'componentcolumn',
                                renderer: function (value, metaData, record, rowIndex) {
                                    return {
                                        xtype: 'displayfield',
                                        value: "<a href='#'>" + value + "</font>",
                                        listeners: {
                                            render: function (display) {
                                                display.getEl().on("click", function () {
                                                    JSOpen({
                                                        id: 'technologfeaturepage',
                                                        url: path + 'partials/mmaterialprocess/technologyfeature/main.html?_id=' + record.get('_id'),
                                                        title: i18n.getKey('technologyFeature'),
                                                        refresh: true
                                                    })
                                                });
                                            }
                                        }
                                    }
                                }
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
                    diySetValue: function (data) {
                        
                        var me = this
                        data = data || [];
                        var idArr = [];
                        for (var i = 0; i < data.length; i++) {
                            idArr.push(data[i]._id);
                        }
                        if (idArr.length > 0) {
                            var url = mBomApiPath + 'api/eds/techCharacters?page=1&start=0&limit=25&filter=' +
                                '[{"name":"includeIds","value":"[' + idArr.toString() + ']","type":"string"}]';
                            JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    me._grid.store.proxy.data = responseText.data.content;
                                    me._grid.store.load();
                                }
                            });
                        }
                    },
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getSubmitValue();
                        var arr = [];
                        for (var i = 0; i < data.length; i++) {
                            arr.push({
                                _id: data[i]._id,
                                clazz: data[i].clazz
                            });
                        }
                        return arr;
                    }
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'workingUnitDescriptions',
                    itemId: 'workingUnitDescriptions',
                    allowBlank: true,
                    fieldLabel: i18n.getKey('workingUnitFeature'),
                    width: 950,
                    autoScroll: true,
                    maxHeight: 350,
                    labelAlign: 'top',
                    minHeight: 100,
                    winTitle: i18n.getKey('workingUnitFeature'),
                    dataWindowCfg: {
                        width: 950
                    },
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                autoLoad: true,
                                clazz: 'CGP.mmaterialprocess.workingunitfeature.store.WorkingUnitFeatureStore',
                            },
                        },
                        filterCfg: {
                            header: false,
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('id'),
                                    isLike: false,
                                    itemId: '_id',
                                },
                                {
                                    name: 'description',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('description'),
                                    itemId: 'description'
                                }
                            ]
                        }
                    },
                    gridConfig: {
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: WorkingUnitFeatureStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: WorkingUnitFeatureStore,
                            emptyMsg: i18n.getKey('noData')
                        },
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                width: 200,
                                dataIndex: '_id',
                                xtype: 'componentcolumn',
                                renderer: function (value, metaData, record, rowIndex) {
                                    return {
                                        xtype: 'displayfield',
                                        value: "<a href='#'>" + value + "</font>",
                                        listeners: {
                                            render: function (display) {
                                                display.getEl().on("click", function () {
                                                    JSOpen({
                                                        id: 'workingunitfeaturepage',
                                                        url: path + 'partials/mmaterialprocess/workingunitfeature/main.html?_id=' + record.get('_id'),
                                                        title: i18n.getKey('workingUnitFeature'),
                                                        refresh: true
                                                    })
                                                });
                                            }
                                        }
                                    }
                                }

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
                                    if (record.get('clazz') == 'com.qpp.qris.eds.domain.workingunit.DeviceDescription') {
                                        var character = record.get('characters')[0];
                                        var comparedValue = character.scope.comparedValue;
                                        var matcherType = character.scope.matcherType;
                                        if (matcherType == 'IN') {
                                            return '机台代码在以下范围:[' + comparedValue + ']';
                                        } else {
                                            return '机台代码不在以下范围:[' + comparedValue + ']';
                                        }
                                    }
                                }

                            }
                        ]
                    },
                    diySetValue: function (data) {
                        
                        var me = this
                        if (data[0] && data[0].characters && data[0].characters.length > 0) {
                            var characters = data[0].characters;
                            var idArr = [];
                            for (var i = 0; i < characters.length; i++) {
                                idArr.push(characters[i]._id);
                            }
                            if (idArr.length > 0) {
                                var url = mBomApiPath + 'api/eds/workingUnitCharacters?page=1&start=0&limit=25&filter=' +
                                    '[{"name":"includeIds","value":"[' + idArr.toString() + ']","type":"string"}]';
                                JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                                    if (success) {
                                        var responseText = Ext.JSON.decode(response.responseText);
                                        me._grid.store.proxy.data = responseText.data.content;
                                        me._grid.store.load();
                                    }
                                });
                            }
                        }
                    },
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getSubmitValue();
                        var arr = [];
                        for (var i = 0; i < data.length; i++) {
                            arr.push({
                                _id: data[i]._id,
                                clazz: data[i].clazz
                            });
                        }
                        if (arr.length > 0) {
                            return [{
                                characters: arr,
                                clazz: 'com.qpp.qris.eds.domain.workingunit.WorkingUnitDescription'
                            }];
                        }
                    }
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'characters',
                    itemId: 'characters',
                    allowBlank: true,
                    fieldLabel: i18n.getKey('processEfficiencyFeature'),
                    width: 950,
                    autoScroll: true,
                    maxHeight: 350,
                    labelAlign: 'top',
                    minHeight: 100,
                    winTitle: i18n.getKey('processEfficiencyFeature'),
                    dataWindowCfg: {
                        width: 600
                    },
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                autoLoad: true,
                                clazz: 'CGP.mmaterialprocess.processefficiencyfeature.store.ProcessEfficiencyFeatureStore',
                            },
                        },
                        filterCfg: {
                            header: false,
                            height: 80,
                            layout: {
                                type: 'table',
                                columns: 2
                            },
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('id'),
                                    isLike: false,
                                    itemId: '_id',
                                },
                                {
                                    name: 'description',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('description'),
                                    itemId: 'description'
                                }
                            ]
                        }
                    },
                    gridConfig: {
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: ProcessEfficiencyFeatureStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: ProcessEfficiencyFeatureStore,
                            emptyMsg: i18n.getKey('noData')
                        },
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: '_id',
                                xtype: 'componentcolumn',
                                renderer: function (value, metaData, record, rowIndex) {
                                    return {
                                        xtype: 'displayfield',
                                        value: "<a href='#'>" + value + "</font>",
                                        listeners: {
                                            render: function (display) {
                                                display.getEl().on("click", function () {
                                                    JSOpen({
                                                        id: 'processfeaturepage',
                                                        url: path + 'partials/mmaterialprocess/processefficiencyfeature/main.html?_id=' + record.get('_id'),
                                                        title: i18n.getKey('processEfficiencyFeature'),
                                                        refresh: true
                                                    })
                                                });
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                text: i18n.getKey('description'),
                                flex: 1,
                                dataIndex: 'description',
                                renderer: function (value, mateData, record) {
                                    if (record.get('clazz') == 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter') {
                                        return record.raw.rtObjectCharacters[0].description;
                                    } else {
                                        return value;
                                    }
                                }
                            }
                        ]
                    },
                    diySetValue: function (data) {
                        
                        var me = this
                        data = data || [];
                        var idArr = [];
                        for (var i = 0; i < data.length; i++) {
                            idArr.push(data[i]._id);
                        }
                        if (idArr.length > 0) {
                            var url = mBomApiPath + 'api/eds/processEfficiencyCharacters?page=1&start=0&limit=25&filter=' +
                                '[{"name":"includeIds","value":"[' + idArr.toString() + ']","type":"string"}]';
                            JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    me._grid.store.proxy.data = responseText.data.content;
                                    me._grid.store.load();
                                }
                            });
                        }
                    },
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getSubmitValue();
                        var arr = [];
                        for (var i = 0; i < data.length; i++) {
                            arr.push({
                                _id: data[i]._id,
                                clazz: data[i].clazz
                            });
                        }
                        return arr;
                    }
                }

            ]
        }
    });
})
