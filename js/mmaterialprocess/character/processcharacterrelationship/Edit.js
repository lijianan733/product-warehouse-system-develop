/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.workingunitcharacter.store.WorkingUnitFeatureStore',
    'CGP.mmaterialprocess.character.techcharacter.store.CharacterFeatureStore',
    'CGP.mmaterialprocess.character.processcharacter.store.ProcessCharacterStore',
    'CGP.mmaterialprocess.character.processcharacterrelationship.model.ProcessCharacterRelationshipModel',
    'CGP.mmaterialprocess.character.config.Config'
])
Ext.onReady(function () {
    var WorkingUnitFeatureStore = Ext.create('Ext.data.Store', {
        model: 'CGP.mmaterialprocess.character.workingunitcharacter.model.WorkingUnitFeatureModel',
        data: [],
        proxy: {
            type: 'memory'
        }
    });
    var CharacterFeatureStore = Ext.create('Ext.data.Store', {
        model: 'CGP.mmaterialprocess.character.techcharacter.model.CharacterFeatureModel',
        data: [],
        proxy: {
            type: 'memory'
        }
    });
    var ProcessCharacterStore = Ext.create('Ext.data.Store', {
        fields: [
            '_id', 'description', 'clazz'
        ],
        data: [],
        proxy: {
            type: 'memory'
        }
    });
    var techCharacterColumns = CGP.mmaterialprocess.character.config.Config.techCharacterColumn;
    techCharacterColumns[0] = {
        xtype: 'atagcolumn',
        text: i18n.getKey('id'),
        dataIndex: '_id',
        clickHandler: function (value, mateData, record) {
            JSOpen({
                id: 'techcharacterpage',
                url: path + 'partials/mmaterialprocess/character/techcharacter/main.html?_id=' + value,
                title: i18n.getKey('工艺特征'),
                refresh: true
            })
        }
    };
    var workingUnitCharacterColumn = CGP.mmaterialprocess.character.config.Config.workingUnitCharacterColumn;
    workingUnitCharacterColumn[0] = {
        xtype: 'atagcolumn',
        text: i18n.getKey('id'),
        width: 200,
        dataIndex: '_id',
        clickHandler: function (value, mateData, record) {
            JSOpen({
                id: 'workingunitfeaturepage',
                url: path + 'partials/mmaterialprocess/character/workingunitcharacter/main.html?_id=' + value,
                title: i18n.getKey('工作单元特征'),
                refresh: true
            })
        }
    };
    var page = Ext.widget({
        xtype: 'uxeditpage',
        i18nblock: i18n.getKey('工序特征关联关系'),
        block: 'mmaterialprocess/character/processcharacterrelationship',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.character.processcharacterrelationship.model.ProcessCharacterRelationshipModel',
            remoteCfg: false,
            defaults: {
                margin: '5 25 10 25'
            },
            layout: 'vbox',
            items: [
                {
                    xtype: 'textfield',
                    hidden: true,
                    allowBlank: true,
                    name: '_id'
                },
                {
                    xtype: 'textarea',
                    name: 'description',
                    itemId: 'description',
                    width: 500,
                    height: 80,
                    labelAlign: 'left',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('description')
                },
                {
                    xtype: 'splitbar',
                    itemId: 'splitBar2',
                    width: '100%',
                    margin: '0',
                    items: [
                        {
                            xtype: 'displayfield',
                            value: '<font color="green" style="font-weight: bold">' + i18n.getKey('工艺特征') + '</font>'
                        }
                    ]
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'techCharacters',
                    itemId: 'techCharacters',
                    labelAlign: 'top',
                    allowBlank: true,
                    width: '100%',
                    isFormField: true,
                    autoScroll: true,
                    maxHeight: 350,
                    dataWindowCfg: {
                        width: 950,
                        winTitle: i18n.getKey('可选的工艺特征')
                    },
                    excludeIdType: 'Number',
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                clazz: 'CGP.mmaterialprocess.character.techcharacter.store.CharacterFeatureStore'
                            },
                        },
                        filterCfg: {
                            header: false,
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'numberfield',
                                    isLike: false,
                                    hideTrigger: true,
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
                                                value: 'com.qpp.qris.eds.domain.process.character.v2.LiteralTechCharacterV2',
                                                display: i18n.getKey('technologyFeature'),
                                            },
                                            {
                                                value: 'com.qpp.qris.eds.domain.process.character.v2.LiteralTechTypeCharacterV2',
                                                display: i18n.getKey('techType') + i18n.getKey('character'),
                                            },
                                            {
                                                value: 'com.qpp.qris.eds.domain.process.character.v2.TechRtObjectCharacterV2',
                                                display: i18n.getKey('techRtObjectFeature'),
                                            }
                                        ]
                                    }),
                                },
                            ]
                        }
                    },
                    gridConfig: {
                        width: 545,
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: CharacterFeatureStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: CharacterFeatureStore,
                            displayInfo: true,
                        },
                        columns: techCharacterColumns
                    },
                },
                {
                    xtype: 'splitbar',
                    itemId: 'splitBar1',
                    width: '100%',
                    margin: '0',
                    items: [
                        {
                            xtype: 'displayfield',
                            value: '<font color="green" style="font-weight: bold">' + i18n.getKey('工作单元特征') + '</font>'
                        }
                    ]
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'workingUnitDescriptions',
                    itemId: 'workingUnitDescriptions',
                    labelAlign: 'top',
                    allowBlank: true,
                    width: '100%',
                    isFormField: true,
                    autoScroll: true,
                    maxHeight: 350,
                    dataWindowCfg: {
                        width: 950,
                        winTitle: i18n.getKey('可选的工作单元特征')
                    },
                    excludeIdType: 'Number',
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                clazz: 'CGP.mmaterialprocess.character.workingunitcharacter.store.WorkingUnitFeatureStore'
                            },
                        },
                        filterCfg: {
                            header: false,
                            items: [
                                {
                                    xtype: 'numberfield',
                                    name: '_id',
                                    isLike: false,
                                    hideTrigger: true,
                                    fieldLabel: i18n.getKey('id'),
                                    itemId: 'id'
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'description',
                                    fieldLabel: i18n.getKey('description'),
                                    itemId: 'description'
                                },
                                {
                                    xtype: 'booleancombo',
                                    name: 'isMannual',
                                    fieldLabel: i18n.getKey('是否人工操作'),
                                    itemId: 'isMannual',
                                    haveReset: true,
                                }
                            ]
                        }
                    },
                    gridConfig: {
                        width: 545,
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: WorkingUnitFeatureStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: WorkingUnitFeatureStore,
                            displayInfo: true,
                        },
                        columns: workingUnitCharacterColumn
                    },
                    diySetValue: function (data) {
                        var me = this;
                        var characters = [];
                        if (data && data.length > 0) {
                            characters = data[0].characters;
                        }
                        me.setSubmitValue(characters);
                    },
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getSubmitValue();
                        if (data && data.length > 0) {
                            return [{
                                clazz: 'com.qpp.qris.eds.domain.process.character.v2.WorkingUnitDescriptionV2',
                                characters: data
                            }];
                        } else {
                            return null;
                        }
                    },
                },
                {
                    xtype: 'splitbar',
                    itemId: 'splitBar3',
                    width: '100%',
                    margin: '0',
                    items: [
                        {
                            xtype: 'displayfield',
                            value: '<font color="green" style="font-weight: bold">' + i18n.getKey('工序信息特征') + '</font>'
                        }
                    ]
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'processInfoDescriptions',
                    itemId: 'processInfoDescriptions',
                    labelAlign: 'top',
                    allowBlank: true,
                    width: '100%',
                    isFormField: true,
                    autoScroll: true,
                    maxHeight: 350,
                    dataWindowCfg: {
                        width: 950,
                        winTitle: i18n.getKey('可选的工序信息特征'),
                    },
                    excludeIdType: 'Number',
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                clazz: 'CGP.mmaterialprocess.character.processcharacter.store.ProcessCharacterStore'
                            },
                        },
                        filterCfg: {
                            header: false,
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'numberfield',
                                    isLike: false,
                                    hideTrigger: true,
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
                                    name: 'clazz',
                                    fieldLabel: i18n.getKey('type'),
                                    itemId: 'type',
                                    editable: false,
                                    displayField: 'display',
                                    valueField: 'value',
                                    store: {
                                        xtype: 'store',
                                        fields: [
                                            'display', 'value'
                                        ],
                                        data: [
                                            {
                                                display: i18n.getKey('inputMaterial') + i18n.getKey('character'),
                                                value: 'com.qpp.qris.eds.domain.process.character.v2.ProcessInputDescriptionV2'
                                            },
                                            {
                                                display: i18n.getKey('排版用色特征配置'),
                                                value: 'com.qpp.qris.eds.domain.process.character.v2.ImpressionColorRangeDescription'
                                            },
                                            {
                                                display: i18n.getKey('排版墨位特征配置'),
                                                value: 'com.qpp.qris.eds.domain.process.character.v2.ImpressionLargeInkDescription'
                                            },
                                        ]
                                    },
                                },

                            ]
                        }
                    },
                    gridConfig: {
                        width: 545,
                        autoScroll: true,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        store: ProcessCharacterStore,
                        bbar: {//底端的分页栏
                            xtype: 'pagingtoolbar',
                            store: ProcessCharacterStore,
                            displayInfo: true,
                        },
                        columns: CGP.mmaterialprocess.character.config.Config.processInfoCharacterColumn
                    },
                },
            ]
        }
    });
});
