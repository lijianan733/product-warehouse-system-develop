/**
 * Created by nan on 2021/11/24.
 * 工艺特征
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.workingunitcharacter.controller.Controller',
    'CGP.mmaterialprocess.character.workingunitcharacter.view.EditWorkingUnitFeatureForm',
    'CGP.mmaterialprocess.character.config.Config'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.character.workingunitcharacter.controller.Controller');
    var columns = CGP.mmaterialprocess.character.config.Config.workingUnitCharacterColumn;
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('workingUnitFeature'),
        block: 'mmaterialprocess/character.workingunitcharacter',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    controller.EditWorkingUnitFeature(grid, null);
                }
            },
            btnImport: {
                width: 150,
                hidden: true,
                text: i18n.getKey('导入人工操作配置'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    controller.importMannalRecord(grid);
                }
            }
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.character.workingunitcharacter.store.WorkingUnitFeatureStore', {}),
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            editDisabled: function (view, row, col, config, record) {
                if (record.get('clazz') == 'com.qpp.qris.eds.domain.process.character.v2.ManPowerCharacterV2') {
                    return true;
                }
            },
            deleteDisabled: function (view, row, col, config, record) {
                if (record.get('clazz') == 'com.qpp.qris.eds.domain.process.character.v2.ManPowerCharacterV2') {
                    return true;
                }
            },
            editActionHandler: function (gridView, rowIndex, colIndex, a, b, record) {//编辑按钮的映射
                controller.EditWorkingUnitFeature(gridView.ownerCt, record);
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
                    xtype: 'booleancombo',
                    name: 'isMannual',
                    fieldLabel: i18n.getKey('是否人工操作'),
                    itemId: 'isMannual',
                    haveReset: true,
                }
            ]
        }
    });
})

