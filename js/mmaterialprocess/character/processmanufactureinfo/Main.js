/**
 * @Description:工序生产信息
 * @author nan
 * @date 2023/4/19
 */
Ext.onReady(function () {
    var store = Ext.create('CGP.mmaterialprocess.character.processmanufactureinfo.store.ProcessManufactureInfoStore');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('工序生产相关信息'),
        block: 'mmaterialprocess/character/processmanufactureinfo',
        editPage: 'edit.html',
        gridCfg: {
            store: store,
            frame: false,
            columnDefaults: {
                sortable: false,
            },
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
                    dataIndex: 'mrpCode',
                    text: i18n.getKey('Mrp系统中工序代码'),
                    width: 150,
                },
                {
                    dataIndex: 'mrpName',
                    text: i18n.getKey('Mrp系统中工序名称'),
                    width: 150,
                },
                {
                    dataIndex: 'loss',
                    text: i18n.getKey('loadingLoss'),
                    width: 200,
                    renderer: function (value, metaData, record) {
                        var str = '';
                        if (value) {
                            var items = [{
                                title: '损耗基数',
                                value: value.lossBase
                            }, {
                                title: '损耗率',
                                value: value.lossRate
                            }];
                            str = JSCreateHTMLTable(items)
                        }
                        return str;
                    }
                },
                {
                    xtype: 'componentcolumn',
                    dataIndex: 'processEfficiency',
                    text: i18n.getKey('processEfficiency'),
                    width: 250,
                    flex: 1,
                    renderer: function (value, metaData, record) {
                        var obj = {
                            processRate: i18n.getKey('processRate'),
                            revisionTime: i18n.getKey('校版时间(秒)'),
                            postTime: i18n.getKey('后置时间(秒)'),
                            machineSizeRatio: i18n.getKey('机器尺寸比率系数'),
                            paperThicknessRatio: i18n.getKey('纸张厚度比率系数'),
                            productTypeRatio: i18n.getKey('产品类型比率系数'),
                            inlineOilRatio: i18n.getKey('连油类型比率系数'),
                        };
                        if (value) {
                            var items = [];
                            for (var i in value) {
                                if (i == 'processRate') {
                                    items.push({
                                        xtype: 'displayfield',
                                        fieldLabel: obj[i],
                                        value: value[i].value + ' ' + value[i].unit
                                    });
                                } else {
                                    items.push({
                                        xtype: 'displayfield',
                                        fieldLabel: obj[i],
                                        value: value[i]
                                    });
                                }
                            }
                            return {
                                xtype: 'container',
                                width: 600,
                                defaults: {
                                    margin: '0 5'
                                },
                                layout: {
                                    type: 'table',
                                    columns: 2,
                                },
                                items: items
                            }
                        } else {
                            return '';
                        }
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
                {
                    xtype: 'textfield',
                    name: 'mrpCode',
                    fieldLabel: i18n.getKey('Mrp系统中工序代码'),
                    itemId: 'mrpCode'
                },
                {
                    xtype: 'textfield',
                    name: 'mrpName',
                    fieldLabel: i18n.getKey('Mrp系统中工序名称'),
                    itemId: 'mrpName'
                },
            ]
        }
    });
});
