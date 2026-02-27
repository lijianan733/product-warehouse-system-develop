/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.config.Config',
    'CGP.mmaterialprocess.character.processmanufactureinfo.model.ProcessManufactureInfoModel',
    'CGP.mmaterialprocess.processefficiency.view.ProcessEfficiencyField'
])
Ext.onReady(function () {
    var page = Ext.widget({
        xtype: 'uxeditpage',
        i18nblock: i18n.getKey('工序生产相关信息'),
        block: 'mmaterialprocess/character/processmanufactureinfo',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.character.processmanufactureinfo.model.ProcessManufactureInfoModel',
            remoteCfg: false,
            fieldDefaults: {},
            useForEach: true,
            isValidForItems: true,
            defaults: {
                width: 500,
                labelAlign: 'left',
                margin: '5 25 5 25',
                labelWidth: 50,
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
                    height: 80,
                    allowBlank: false,
                    fieldLabel: i18n.getKey('description')
                },
                //东莞Mrp系统中工序的code
                {
                    xtype: 'textfield',
                    name: 'mrpCode',
                    itemId: 'mrpCode',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('Mrp系统中工序代码')
                },
                //东莞Mrp系统中工序的name
                {
                    xtype: 'textfield',
                    name: 'mrpName',
                    itemId: 'mrpName',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('Mrp系统中工序名称')
                },
                //损耗
                {
                    xtype: 'uxfieldset',
                    name: 'loss',
                    itemId: 'loss',
                    margin: '5 25 20 25',
                    title: i18n.getKey('loadingLoss'),
                    layout: 'vbox',
                    legendItemConfig: {
                        disabledBtn: {
                            hidden: false,
                            disabled: false,
                            isUsable: false,//初始化时，是否是禁用
                        },
                    },
                    defaults: {
                        minValue: 0,
                        decimalPrecision: 8,//8位小数
                        allowDecimals: true,
                        width: '100%',
                    },
                    items: [
                        {
                            xtype: 'numberfield',
                            name: 'lossBase',
                            itemId: 'lossBase',
                            tipInfo: '调试人员调试机器时预计损耗的数量',
                            fieldLabel: i18n.getKey('lossBase')
                        },
                        {
                            xtype: 'numberfield',
                            name: 'lossRate',
                            itemId: 'lossRate',
                            allowBlank: false,
                            tipInfo: '机器运行时预计的损耗率',
                            fieldLabel: i18n.getKey('lossRate')
                        },
                    ]
                },
                //工序效率
                {
                    xtype: 'uxfieldset',
                    name: 'processEfficiency',
                    title: i18n.getKey('processEfficiency'),
                    itemId: 'processEfficiency',
                    width: 900,
                    margin: '15 25 5 25',
                    defaults: {
                        minValue: 0,
                        width: 400,
                        margin: 5,
                        allowBlank: false,
                    },
                    legendItemConfig: {
                        disabledBtn: {
                            hidden: false,
                            disabled: false,
                            isUsable: false,//初始化时，是否是禁用
                        },
                    },
                    layout: {
                        type: 'table',
                        columns: 2
                    },
                    items: [
                        {
                            xtype: 'uxfieldcontainer',
                            name: 'processRate',
                            itemId: 'processRate2',
                            fieldLabel: i18n.getKey('processRate'),
                            layout: 'hbox',
                            defaults: {
                                allowBlank: true
                            },
                            isValid: function () {
                                var isValid = true;
                                for (var i = 0; i < this.items.items.length; i++) {
                                    var item = this.items.items[i];
                                    if (item.isValid() == false) {
                                        isValid = false;
                                    }
                                }
                                return isValid;
                            },
                            getErrors: function () {
                                return '工序效率单位不能为空';
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'value',
                                    name: 'value',
                                    flex: 1,
                                    margin: '0 5 0 0',
                                    listeners: {
                                        change: function (combo, newValue, oldValue) {
                                            var unit = combo.ownerCt.getComponent('unit');
                                            if (newValue) {
                                                unit.setAllowBlank(false);
                                            } else {
                                                unit.setAllowBlank(true);
                                            }
                                            unit.isValid();
                                        }
                                    }
                                },
                                {
                                    xtype: 'combo',
                                    itemId: 'unit',
                                    name: 'unit',
                                    editable: true,
                                    flex: 1,
                                    displayField: 'display',
                                    valueField: 'value',
                                    margin: '0 0 0 0',
                                    value: '张/小时',
                                    hideLabel: true,
                                    store: {
                                        xtype: 'store',
                                        fields: ['value', 'display'],
                                        data: [{
                                            value: '石/小时',
                                            display: '石/小时'
                                        }, {
                                            value: '张/小时',
                                            display: '张/小时'
                                        }]
                                    },
                                },
                            ]
                        },
                        {
                            xtype: 'numberfield',
                            name: 'revisionTime',
                            itemId: 'revisionTime',
                            fieldLabel: i18n.getKey('校版时间(秒)'),
                        },
                        {
                            xtype: 'numberfield',
                            name: 'postTime',
                            itemId: 'postTime',
                            fieldLabel: i18n.getKey('后置时间(秒)'),
                        }, {
                            xtype: 'numberfield',
                            name: 'machineSizeRatio',
                            itemId: 'machineSizeRatio',
                            fieldLabel: i18n.getKey('机器尺寸比率系数'),
                        }, {
                            xtype: 'numberfield',
                            name: 'paperThicknessRatio',
                            itemId: 'paperThicknessRatio',
                            fieldLabel: i18n.getKey('纸张厚度比率系数'),
                        }, {
                            xtype: 'numberfield',
                            name: 'productTypeRatio',
                            itemId: 'productTypeRatio',
                            fieldLabel: i18n.getKey('产品类型比率系数'),
                        },
                        {
                            xtype: 'numberfield',
                            name: 'inlineOilRatio',
                            itemId: 'inlineOilRatio',
                            fieldLabel: i18n.getKey('连油类型比率系数'),
                        }
                    ]
                },
            ]
        }
    });
});
