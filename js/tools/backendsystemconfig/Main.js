/**
 * @Description:后台的系统配置参数 只有指定角色的用户可以查看编辑 角色 backEndManager
 * @author nan
 * @date 2024/6/25
 */
Ext.Loader.syncRequire([
    'CGP.common.field.ProductGridCombo',
    'CGP.customer.store.CustomerStore',
    'CGP.tools.backendsystemconfig.store.ParameterStore'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('后台配置参数'),
        editPage: 'edit.html',
        block: 'tools/backendsystemconfig',
        gridCfg: {
            store: Ext.create("CGP.tools.backendsystemconfig.store.ParameterStore"),
            tbar: {
                btnConfig: {
                    text: '清除所有系统缓存',
                    iconCls: 'icon_clear',
                    width: 150,
                    handler: function () {
                        Ext.Msg.confirm('提示', '确定清除所有缓存？', function (selector) {
                            if (selector === 'yes') {
                                var url = adminPath + 'api/commonproperties/cleanCache';
                                JSAjaxRequest(url, 'DELETE', true, null, '清除完成', function (require, success, response) {
                                }, true);
                            }
                        });
                    }
                },
                msgDisplay: {
                    hidden: false,
                    value: '双击单元格进行编辑;ctrl+回车进行保存;'
                },
                disabledButtons: ['read', 'clear', 'sepQuery'],
            },
            plugins: [
                new Ext.grid.plugin.CellEditing({
                    clicksToEdit: 2
                })
            ],
            columns: [
                {
                    dataIndex: '_id',
                    text: 'id'
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: '_id',
                    getDisplayName: function (value, metaData, record) {
                        return '<a href="#" style="color: blue">查看缓存值</a>'
                    },
                    clickHandler: function (value, metaData, record, rowIndex, colIndex, store, view) {
                        var url = adminPath + 'api/commonproperties/key' +
                            '?key=' + record.get('key') +
                            '&mode=' + record.get('applicationMode');
                        JSAjaxRequest(url, "GET", true, null, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    Ext.Msg.alert('缓存值', responseText.data);
                                }
                            }
                        }, true);

                    }
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: '_id',
                    getDisplayName: function (value, metaData, record) {
                        return '<a href="#" style="color: blue">清除缓存值</a>'
                    },
                    clickHandler: function (value, metaData, record, rowIndex, colIndex, store, view) {
                        Ext.Msg.confirm('提示', '确定清除该缓存？', function (selector) {
                            if (selector === 'yes') {
                                var url = adminPath + 'api/commonproperties/cleanCache/key' +
                                    '?key=' + record.get('key') +
                                    '&mode=' + record.get('applicationMode');
                                JSAjaxRequest(url, 'DELETE', true, null, '清除完成', function (require, success, response) {
                                }, true);
                            }
                        })
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'key',
                    text: 'key',
                    flex: 1,
                    editor: {
                        xtype: 'textarea',
                        allowBlank: false
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'value',
                    text: 'value',
                    flex: 2,
                    editor: {
                        xtype: 'textarea',
                        allowBlank: false
                    }
                },
                {
                    width: 250,
                    dataIndex: 'applicationMode',
                    text: '模式',
                    editor: {
                        xtype: 'combo',
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        store: {
                            xtype: 'store',
                            fields: [
                                'value', 'display'
                            ],
                            data: [
                                {
                                    value: 'Stage',
                                    display: 'Stage'
                                },
                                {
                                    value: 'Production',
                                    display: 'Production'
                                }
                            ]
                        }
                    }
                },

            ]
        },
        filterCfg: {
            items: [
                {
                    xtype: 'numberfield',
                    fieldLabel: 'id',
                    name: '_id',
                    isLike: false,
                    itemId: '_id'
                },
                {
                    xtype: 'textfield',
                    fieldLabel: 'key',
                    name: 'key',
                    isLike: true,
                    itemId: 'key'
                },
                {
                    xtype: 'combo',
                    name: 'applicationMode',
                    itemId: 'applicationMode',
                    fieldLabel: '状态',
                    editable: false,
                    valueField: 'value',
                    displayField: 'display',
                    store: {
                        xtype: 'store',
                        fields: [
                            'value', 'display'
                        ],
                        data: [
                            {
                                value: 'Stage',
                                display: 'Stage'
                            },
                            {
                                value: 'Production',
                                display: 'Production'
                            }
                        ]
                    }
                },
            ]
        }
    });
})
