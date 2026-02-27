/**
 * Created by nan on 2019/4/23.
 * 工艺特征
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processefficiencyfeature.view.CMKYImpressionFeatureForm',
    'CGP.mmaterialprocess.processefficiencyfeature.view.ProcessEfficiencyInputFeatureForm'
])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.processefficiencyfeature.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('processEfficiencyFeature'),
        block: 'mmaterialprocess/processefficiencyfeature',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                width: 100,
                text: i18n.getKey('add'),
                menu: {
                    items: [
                        {
                            text: i18n.getKey('CMYK打印工序特征'),
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                controller.editFeature('com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription', grid, null);
                            }
                        },
                        {
                            text: i18n.getKey('工序输入物料特征'),
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt;
                                controller.editFeature('com.qpp.qris.eds.domain.efficiency.ProcessEfficiencyInputDescription', grid, null);
                            }
                        }
                    ]
                },
                handler: function () {
                }
            }
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.processefficiencyfeature.store.ProcessEfficiencyFeatureStore', {}),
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
                        return value;
                    }
                },
                {
                    text: i18n.getKey('type'),
                    flex: 1,
                    dataIndex: 'clazz',
                    renderer: function (value, mateData, record) {
                        var str = '';
                        if (value == 'com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription') {
                            str = 'CMYK打印工序特征';
                        } else if (value == 'com.qpp.qris.eds.domain.efficiency.ProcessEfficiencyInputDescription') {
                            str = '工序输入物料特征';
                        }
                        return str;
                    }
                },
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
                    name: 'clazz',
                    xtype: 'combo',
                    isLike: false,
                    store: {
                        xtype: 'store',
                        fields: ['display', 'value'],
                        data: [
                            {
                                display: 'CMYK打印工序特征',
                                value: 'com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription'
                            },
                            {
                                display: '普通工序特征',
                                value: 'com.qpp.qris.eds.domain.efficiency.ProcessEfficiencyInputDescription'
                            }
                        ]
                    },
                    editable: false,
                    displayField: 'display',
                    valueField: 'value',
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'clazz'
                },
            ]
        }
    });
})

