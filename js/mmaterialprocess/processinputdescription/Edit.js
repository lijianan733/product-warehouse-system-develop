/**
 * Created by nan on 2021/12/1.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processinputdescription.model.ProcessInputDescriptionModel',
    'CGP.mmaterialprocess.lossrate.view.PathSelectorByMMU',
    'CGP.mmaterialprocess.mbom.model.Material'
])
Ext.onReady(function () {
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
    var MMURtObjectCharacterStore = Ext.create('Ext.data.Store', {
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
        data: [],
        proxy: {
            type: 'pagingmemory'
        }
    });
    var MMUPathCharacterStore = Ext.create('Ext.data.Store', {
        model: 'CGP.mmaterialprocess.mbom.model.Material',
        data: [],
        proxy: {
            type: 'pagingmemory'
        }
    })
    var page = Ext.widget({
        block: 'mmaterialprocess/processinputdescription',
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.processinputdescription.model.ProcessInputDescriptionModel',
            remoteCfg: false,
            columnCount: 1,
            useForEach: true,
            isValidForItems: true,
            diyGetValue: function () {
                var me = this;
                var data = [];
                for (var i = 0; i < me.items.items.length; i++) {
                    var item = me.items.items[i];
                    var name = item.getName().substring('CGP.mmaterialprocess.processinputdescription.model.ProcessInputDescriptionModel'.length + 1)
                    if (item.diyGetValue) {
                        data[name] = item.diyGetValue();
                    } else {
                        data[name] = item.getValue();
                    }
                }
                var MMUPathCharacter = data['MMUPathCharacter'];
                var MMURtObjectCharacter = data['MMURtObjectCharacter'] || [];
                MMURtObjectCharacter.push(MMUPathCharacter);
                data['characters'] = MMURtObjectCharacter;
                console.log(data);
                return data;
            },
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    allowBlank: true,
                    hidden: true,
                    fieldLabel: i18n.getKey('_id'),
                    itemId: '_id'
                },
                {
                    name: 'clazz',
                    xtype: 'textfield',
                    allowBlank: true,
                    hidden: true,
                    value: 'com.qpp.qris.eds.domain.loss.ProcessInputDescription',
                    fieldLabel: i18n.getKey('clazz'),
                    itemId: 'clazz'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    allowBlank: false,
                    margin: '5 25 5 25',
                    labelAlign: 'left',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'MMUPathCharacter',
                    itemId: 'MMUPathCharacter',
                    allowBlank: true,
                    fieldLabel: i18n.getKey('工序输入物料(MMU)'),
                    width: 900,
                    labelAlign: 'top',
                    margin: '5 25 5 25',
                    autoScroll: true,
                    maxHeight: 350,
                    minHeight: 100,
                    winTitle: i18n.getKey('工序输入物料'),
                    dataWindowCfg: {
                        width: 900
                    },
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                autoLoad: true,
                                clazz: 'CGP.mmaterialprocess.mbom.store.MMaterial',
                            },
                        },
                        filterCfg: {
                            header: false,
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'textfield',
                                    isLike: false,
                                    fieldLabel: i18n.getKey('id'),
                                    itemId: 'id'
                                },
                                {
                                    name: 'name',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('name'),
                                    itemId: 'name'
                                },
                                {
                                    name: 'code',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('code'),
                                    itemId: 'code'
                                },
                                {
                                    name: 'parent.idReference',
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('parent'),
                                    itemId: 'parent'
                                },
                                {
                                    name: 'clazz',
                                    xtype: 'textfield',
                                    hidden: true,
                                    isLike: false,
                                    value: 'com.qpp.qris.eds.domain.material.MMU',
                                    fieldLabel: i18n.getKey('clazz'),
                                    itemId: 'type'
                                },
                            ]
                        }
                    },
                    gridConfig: {
                        autoScroll: true,
                        loadMask: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: MMUPathCharacterStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: MMUPathCharacterStore,
                        },
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: '_id',
                                width: 80,
                            },
                            {
                                text: i18n.getKey('name'),
                                dataIndex: 'name',
                                width: 180,
                                xtype: 'gridcolumn',
                            },
                            {
                                text: i18n.getKey('description'),
                                dataIndex: 'description',
                                width: 200,
                                xtype: 'gridcolumn',
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return i18n.getKey(value);
                                }
                            },
                            {
                                text: i18n.getKey('parent(MMT)'),
                                dataIndex: 'parent',
                                renderer: function (value, metadata) {
                                    if (value) {
                                        return value.idReference
                                    }
                                }
                            },
                            {
                                text: i18n.getKey('unit'),
                                dataIndex: 'unit',
                                width: 80,
                                xtype: 'gridcolumn',
                            },
                            {
                                text: i18n.getKey('status'),
                                dataIndex: 'state',
                                width: 80,
                                xtype: 'gridcolumn',
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    var stateText = {"Effective": "正在使用", "Ineffective": "未使用"};
                                    return stateText[value];
                                }
                            },
                            {
                                text: i18n.getKey('type'),
                                dataIndex: 'type',
                                xtype: 'gridcolumn',
                                flex: 1,
                                renderer: function (value, metadata) {
                                    var type;
                                    if (value == 'MaterialSpu') {
                                        type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                                    } else if (value == 'MaterialType') {
                                        type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                                    }
                                    return type;
                                }
                            },
                        ]
                    },
                    diySetValue: function (data) {
                        var me = this
                        data = data.optionalMMUIds || [];
                        if (data.length > 0) {
                            var url = mBomApiPath + 'api/eds/materials?page=1&start=0&limit=25&filter=' +
                                '[{"name":"includeIds","value":"[' + data.toString() + ']","type":"string"}]';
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
                            arr.push(data[i]._id);
                        }
                        return {
                            optionalMMUIds: arr,
                            clazz: 'com.qpp.qris.eds.domain.loss.MMUPathCharacter'
                        };
                    }
                },
                {
                    xtype: 'gridfieldwithcrudv2',
                    allowBlank: true,
                    fieldLabel: i18n.getKey('物料RtObject特征'),
                    name: 'MMURtObjectCharacter',
                    itemId: 'MMURtObjectCharacter',
                    width: 900,
                    labelAlign: 'top',
                    margin: '5 25 5 25',
                    winConfig: {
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
                    },
                    gridConfig: {
                        store: MMURtObjectCharacterStore,
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: MMURtObjectCharacterStore
                        },
                        columns: [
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
                        ]
                    },
                    diySetValue: function (data) {
                        if (data && data.rtObjectCharacters.length > 0) {
                            this.setSubmitValue(data.rtObjectCharacters);
                        }
                    },
                    diyGetValue: function () {
                        return [
                            {
                                rtObjectCharacters: this.getSubmitValue(),
                                clazz: 'com.qpp.qris.eds.domain.loss.MMURtObjectCharacter'
                            }
                        ]
                    }
                }
            ]
        },
    })
})

