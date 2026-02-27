/**
 * Created by nan on 2021/11/24.
 * 工艺特征
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.workingunitfeature.controller.Controller',
    'CGP.mmaterialprocess.workingunitfeature.view.EditWorkingUnitFeatureForm'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.workingunitfeature.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('workingUnitFeature'),
        block: 'mmaterialprocess/workingunitfeature',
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
                disabled: true,
                text: i18n.getKey('导入人工操作配置'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    controller.importMannalRecord(grid);
                }
            }
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.workingunitfeature.store.WorkingUnitFeatureStore', {}),
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            editDisabled: function (view, row, col, config, record) {
                if (record.get('clazz') == 'com.qpp.qris.eds.domain.workingunit.ManPowerCharacter') {
                    return true;
                }
            },
            deleteDisabled: function (view, row, col, config, record) {
                if (record.get('clazz') == 'com.qpp.qris.eds.domain.workingunit.ManPowerCharacter') {
                    return true;
                }
            },
            editActionHandler: function (gridView, rowIndex, colIndex, a, b, record) {//编辑按钮的映射
                controller.EditWorkingUnitFeature(gridView.ownerCt, record);
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 200,
                    dataIndex: '_id'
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

            ]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    id: 'description',
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
            ]
        }
    });
})

