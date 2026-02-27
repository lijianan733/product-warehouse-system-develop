/**
 * Created by shirley on 2021/06/22.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processefficiency.store.ProcessEfficiencyStore'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('processEfficiency'),
        block: 'mmaterialprocess/processefficiency',
        // 编辑页面
        editPage: 'edit.html',
        gridCfg: {
            // store是指store.js
            store: Ext.create('CGP.mmaterialprocess.processefficiency.store.ProcessEfficiencyStore'),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle',
                sortable: false,
                menuDisabled: true,
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id'
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    itemId: 'description'
                },
                {
                    text: i18n.getKey('processRate'),
                    dataIndex: 'processEfficiency',
                    itemId: 'processEfficiency',
                    renderer: function (value, mateData, record) {
                        return value.processRate.value + value.processRate.unit;

                    }
                },
                {
                    text: i18n.getKey('校版时间(秒)'),
                    dataIndex: 'processEfficiency',
                    itemId: 'revisionTime',
                    renderer: function (value, mateData, record) {
                        return value.revisionTime;
                    }
                }, {
                    text: i18n.getKey('后置时间(秒)'),
                    dataIndex: 'processEfficiency',
                    itemId: 'postTime',
                    renderer: function (value, mateData, record) {
                        return value.postTime;

                    }
                }, {
                    text: i18n.getKey('机器尺寸比率系数'),
                    dataIndex: 'processEfficiency',
                    itemId: 'machineSizeRatio',
                    width: 150,
                    renderer: function (value, mateData, record) {
                        return value.machineSizeRatio;

                    }
                }, {
                    text: i18n.getKey('纸张厚度比率系数'),
                    dataIndex: 'processEfficiency',
                    itemId: 'paperThicknessRatio',
                    width: 150,
                    renderer: function (value, mateData, record) {
                        return value.paperThicknessRatio;

                    }
                }, {
                    text: i18n.getKey('产品类型比率系数'),
                    dataIndex: 'processEfficiency',
                    itemId: 'productTypeRatio',
                    width: 150,
                    renderer: function (value, mateData, record) {
                        return value.productTypeRatio;

                    }
                }, {
                    text: i18n.getKey('连油类型比率系数'),
                    dataIndex: 'processEfficiency',
                    itemId: 'inlineOilRatio',
                    minWidth: 150,
                    flex: 1,
                    renderer: function (value, mateData, record) {
                        return value.inlineOilRatio;

                    }
                }

            ]

        },

        // 查询输入框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id'
                }, {
                    itemId: 'description',
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                },
            ]
        }
    });
})
