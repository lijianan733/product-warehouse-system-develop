/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.processcharacterrelationship.store.ProcessCharacterRelationshipStore',
    'CGP.mmaterialprocess.character.workingunitcharacter.store.WorkingUnitFeatureStore',
    'CGP.mmaterialprocess.character.techcharacter.store.CharacterFeatureStore',
    'CGP.mmaterialprocess.character.processcharacter.store.ProcessCharacterStore',
    'CGP.mmaterialprocess.character.config.Config'
])
Ext.onReady(function () {
    var store = Ext.create('CGP.mmaterialprocess.character.processcharacterrelationship.store.ProcessCharacterRelationshipStore');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('工序特征关联关系'),
        block: 'mmaterialprocess/character/processcharacterrelationship',
        editPage: 'edit.html',
        gridCfg: {
            store: store,
            frame: false,
            columns: [
                {
                    dataIndex: '_id',
                    width: 150,
                    text: i18n.getKey('id')
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                    width: 250,
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'techCharacters',
                    text: i18n.getKey('工艺特征'),
                    width: 250,
                    getDisplayName: function (value, metaData, record) {
                        var me = this;
                        if (value && value.length > 0) {
                            return '<a href="#" style="color: blue">查看</a>';
                        } else {
                            return '';
                        }
                    },
                    clickHandler: function (value, metaData, record) {
                        var me = this;
                        var character = value;
                        var characterStore = Ext.create('Ext.data.Store', {
                            model: 'CGP.mmaterialprocess.character.techcharacter.model.CharacterFeatureModel',
                            data: character,
                            proxy: {
                                type: 'memory'
                            }
                        });
                        var columns = CGP.mmaterialprocess.character.config.Config.techCharacterColumn;
                        columns[0] = {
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
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            layout: 'fit',
                            title: i18n.getKey('工艺特征'),
                            items: [
                                {
                                    xtype: 'grid',
                                    width: 800,
                                    store: characterStore,
                                    autoScroll: true,
                                    maxHeight: 500,
                                    columns: columns,
                                    bbar: {
                                        xtype: 'pagingtoolbar',
                                        store: characterStore
                                    }
                                }
                            ]
                        });
                        win.show();
                    }
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'workingUnitDescriptions',
                    text: i18n.getKey('工作单元特征'),
                    width: 250,
                    getDisplayName: function (value, metaData, record) {
                        var me = this;
                        if (value && value.length > 0) {
                            return '<a href="#" style="color: blue">查看</a>';
                        } else {
                            return '';
                        }
                    },
                    clickHandler: function (value, metaData, record) {
                        var me = this;
                        var character = [];
                        if (value && value.length > 0) {
                            character = value[0].characters;
                        }
                        var characterStore = Ext.create('Ext.data.Store', {
                            model: 'CGP.mmaterialprocess.character.workingunitcharacter.model.WorkingUnitFeatureModel',
                            data: character,
                            proxy: {
                                type: 'memory'
                            }
                        });
                        var columns = CGP.mmaterialprocess.character.config.Config.workingUnitCharacterColumn;
                        columns[0] = {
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
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            layout: 'fit',
                            title: i18n.getKey('工作单元特征'),
                            items: [
                                {
                                    xtype: 'grid',
                                    width: 600,
                                    store: characterStore,
                                    autoScroll: true,
                                    maxHeight: 500,
                                    columns: columns,
                                    bbar: {
                                        xtype: 'pagingtoolbar',
                                        store: characterStore
                                    }
                                }
                            ]
                        });
                        win.show();
                    }
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'processInfoDescriptions',
                    text: i18n.getKey('工序信息特征'),
                    width: 250,
                    getDisplayName: function (value, metaData, record) {
                        if (value && value.length > 0) {
                            return '<a href="#" style="color: blue">查看</a>';
                        } else {
                            return '';
                        }
                    },
                    clickHandler: function (value, metaData, record) {
                        var character = value;
                        var characterStore = Ext.create('Ext.data.Store', {
                            fields: [
                                '_id', 'description', 'clazz'
                            ],
                            data: character,
                            proxy: {
                                type: 'memory'
                            }
                        });
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            layout: 'fit',
                            title: i18n.getKey('工序信息特征'),
                            items: [
                                {
                                    xtype: 'grid',
                                    width: 800,
                                    store: characterStore,
                                    autoScroll: true,
                                    maxHeight: 500,
                                    columns: CGP.mmaterialprocess.character.config.Config.processInfoCharacterColumn,
                                    bbar: {
                                        xtype: 'pagingtoolbar',
                                        store: characterStore
                                    }
                                }
                            ]
                        });
                        win.show();
                    }
                }
            ]
        },
        // 查询输入框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    isLike: false,
                    allowDecimals: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
            ]
        }
    });
});
