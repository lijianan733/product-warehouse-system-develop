/**
 * Created by nan on 2019/4/23.
 * 工艺特征
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.umu.store.UMUStore',
    'CGP.mmaterialprocess.character.techcharacter.view.TechFeatureForm',
    'CGP.mmaterialprocess.character.techcharacter.view.TechRtObjectFeatureForm',
    'CGP.mmaterialprocess.character.techcharacter.view.TechTypeFeatureForm',
    'CGP.mmaterialprocess.character.config.Config'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.character.techcharacter.controller.Controller');
    var columns = CGP.mmaterialprocess.character.config.Config.techCharacterColumn;
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('technologyFeature'),
        block: 'mmaterialprocess/character.techcharacter',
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
                                controller.editFeature('com.qpp.qris.eds.domain.process.character.v2.LiteralTechCharacterV2', grid, null);
                            }
                        },
                        {
                            text: 'TechType工艺' + i18n.getKey('character'),
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                controller.editFeature('com.qpp.qris.eds.domain.process.character.v2.LiteralTechTypeCharacterV2', grid, null);
                            }

                        },
                        {
                            text: i18n.getKey('techRtObjectFeature'),
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                controller.editFeature('com.qpp.qris.eds.domain.process.character.v2.TechRtObjectCharacterV2', grid, null);
                            }
                        }
                    ]
                },
                handler: function () {
                }
            }
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.character.techcharacter.store.CharacterFeatureStore', {}),
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            editActionHandler: function (gridView, rowIndex, colIndex, a, b, record) {//编辑按钮的映射
                controller.editFeature(record.get('clazz'), gridView.ownerCt, record);
            },
            columns: columns
        },
        // 搜索框
        filterCfg: {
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
    });
})

