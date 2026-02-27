/**
 * @Description:通过指定输入物料mmu列表来筛选工序
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.common.commoncomp.MBomMaterialSelectField',
    'CGP.mmaterialprocess.character.processcharacter.view.PathSelectorByMMU',
    'CGP.mmaterialprocess.character.processcharacter.view.process.EditMMUInputCharacterWin'
]);
Ext.define('CGP.mmaterialprocess.character.processcharacter.view.process.MMUInputCharacterGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    alias: 'widget.mmuinput_character_grid',
    title: '输入物料特征',
    resourceName: i18n.getKey('process') + i18n.getKey('character'),
    initComponent: function () {
        var me = this;
        var store = Ext.create('CGP.mmaterialprocess.character.processcharacter.store.MMUInputCharacterStore', {
            autoLoad: true,
        });
        me.gridCfg = Ext.Object.merge({
            store: store,
            editAction: true,
            deleteAction: true,
            editActionHandler: function (gridView, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                var grid = gridView.ownerCt;
                var win = Ext.create('CGP.mmaterialprocess.character.processcharacter.view.process.EditMMUInputCharacterWin', {
                    modal: true,
                    width: 800,
                    layout: 'fit',
                    record: record,
                    outGrid: grid,
                });
                win.show();
            },
            tbar: {
                xtype: 'uxstandardtoolbar',
                disabledButtons: ['config', 'export', 'import'],
                hiddenButtons: ['read', 'clear'],
                itemId: 'toolbar',
                btnCreate: {
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        var win = Ext.create('CGP.mmaterialprocess.character.processcharacter.view.process.EditMMUInputCharacterWin', {
                            modal: true,
                            width: 800,
                            layout: 'fit',
                            record: null,
                            outGrid: grid,
                        });
                        win.show();
                    }
                }
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 90,
                    dataIndex: '_id',
                    sortable: true
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 250,
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('输入物料路径特征'),
                    dataIndex: 'characters',
                    flex: 1,
                    getDisplayName: function (value, metaDate, record) {
                        var MMUPathCharacter = null;
                        var display = '';
                        value.map(function (item) {
                            if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMUPathCharacter') {
                                MMUPathCharacter = item;
                                display = '<a href="#">查看</a>';
                            }
                        });
                        return display;
                    },
                    clickHandler: function (value, metadata, record) {
                        var MMUPathCharacter = null;
                        value.map(function (item) {
                            if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMUPathCharacter') {
                                MMUPathCharacter = item;
                            }
                        });
                        var MaterialStore = Ext.create('CGP.mmaterialprocess.lossrate.store.MaterialStore', {
                            autoLoad: true,
                            params: {
                                filter: '[{"name":"includeIds","value":"[' + MMUPathCharacter.optionalMMUIds.toString() + ']","type":"string"}]'
                            }
                        });
                        var win = Ext.create('Ext.window.Window', {
                            title: '查看输入物料路径特征',
                            layout: 'fit',
                            modal: true,
                            width: 800,
                            maxHeight: 500,
                            items: [
                                {
                                    xtype: 'grid',
                                    store: MaterialStore,
                                    columns: [
                                        {
                                            text: i18n.getKey('material') + i18n.getKey('id'),
                                            dataIndex: '_id',
                                            xtype: 'componentcolumn',
                                            width: 80,
                                        },
                                        {
                                            text: i18n.getKey('name'),
                                            dataIndex: 'name',
                                            width: 180,
                                            sortable: true,
                                            renderer: function (value, metadata) {
                                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                                return value;
                                            }
                                        },
                                        {
                                            text: i18n.getKey('unit'),
                                            dataIndex: 'unit',
                                            width: 80,
                                            renderer: function (value, metadata) {
                                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                                return value;
                                            }
                                        },
                                        {
                                            text: i18n.getKey('status'),
                                            dataIndex: 'state',
                                            width: 80,
                                            renderer: function (value, metadata) {
                                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                                var stateText = {"Effective": "正在使用", "Ineffective": "未使用"};
                                                return stateText[value];
                                            }
                                        },
                                        {
                                            text: i18n.getKey('isVirtual'),
                                            dataIndex: 'isVirtual',
                                            width: 80,
                                            renderer: function (value, metadata) {
                                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                                return i18n.getKey(value);
                                            }
                                        },
                                        {
                                            text: i18n.getKey('type'),
                                            dataIndex: 'type',
                                            width: 80,
                                            sortable: false,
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
                                        {
                                            text: i18n.getKey('description'),
                                            dataIndex: 'description',
                                            flex: 1,
                                            tdCls: 'vertical-middle',
                                            renderer: function (value, metadata) {
                                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                                return i18n.getKey(value);
                                            }
                                        }
                                    ]
                                }
                            ]
                        });
                        win.show();
                    }
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('输入物料的属性特征'),
                    dataIndex: 'characters',
                    flex: 1,
                    getDisplayName: function (value, metaDate, record) {
                        var MMUPathCharacter = null;
                        var display = '';
                        value.map(function (item) {
                            if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMURtObjectCharacter') {
                                MMUPathCharacter = item;
                                display = '<a href="#">查看</a>';
                            }
                        });
                        return display;
                    },
                    clickHandler: function (value, metadata, record) {
                        var MMURtObjectCharacter = null;
                        value.map(function (item) {
                            if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMURtObjectCharacter') {
                                MMURtObjectCharacter = item;
                            }
                        });
                        var rtObjectCharacters = MMURtObjectCharacter.rtObjectCharacters;
                        var win = Ext.create('Ext.window.Window', {
                            title: '查看输入物料的属性特征',
                            layout: 'fit',
                            width: 800,
                            modal: true,
                            maxHeight: 500,
                            items: [
                                {
                                    xtype: 'grid',
                                    store: {
                                        xtype: 'store',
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
                                                type: 'string'
                                            },
                                            {
                                                name: 'matcherType',
                                                type: 'string'
                                            }],
                                        data: rtObjectCharacters,
                                    },
                                    columns: [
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
                                            dataIndex: 'codeOrId',
                                            renderer: function (value, mateData, record) {
                                                var rtObjectCharacters = record.getData();
                                                if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                                                    return i18n.getKey('属性名匹配');
                                                } else if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                                                    return i18n.getKey('属性值匹配');
                                                }
                                            }
                                        },
                                        {
                                            text: i18n.getKey('匹配规则'),
                                            dataIndex: 'codeScope',
                                            flex: 1,
                                            renderer: function (value, mateData, record) {
                                                var rtObjectCharacters = record.getData();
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
                                            }
                                        }
                                    ]
                                }
                            ]
                        });
                        win.show();
                    }
                },
            ]
        }, me.gridCfg);
        me.filterCfg = Ext.Object.merge({
            defaults: {
                width: 280
            },
            items: [
                {
                    xtype: 'numberfield',
                    name: '_id',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    isLike: false,
                    itemId: '_id'
                },
                {
                    xtype: 'textfield',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    xtype: 'textfield',
                    name: 'clazz',
                    itemId: 'clazz',
                    hidden: true,
                    value: 'com.qpp.qris.eds.domain.process.character.v2.ProcessInputDescriptionV2',
                }
            ]
        }, me.filterCfg);
        me.callParent(arguments);
    }
})