/**
 * @Description:
 * @author nan
 * @date 2023/8/23
 */
Ext.define('CGP.product.view.productconfig.view.ModifyVersionColumn', {
    alias: 'widget.modify_version_column',
    extend: 'Skirtle.grid.column.Component',
    text: i18n.getKey('子版本'),
    dataIndex: 'modifyVersion',
    minWidth: 60,
    allowRecordId: null,
    productType: null,//产品模式 Sku  Configurable
    renderer: function (value, metaData, record, rowIdx, colIdx, store) {
        //测试版本记录,且为可配置产品
        var canUpgradeModifyVersion = (record.get('canUpgradeModifyVersion') && metaData.column.productType == 'Configurable');
        return {
            xtype: 'container',
            layout: {
                type: 'table',
                columns: 2
            },
            defaults: {
                margin: '0 5'
            },
            items: [
                {
                    xtype: 'displayfield',
                    value: '<font color="red">' + value + '</font>',
                    rowspan: 2,
                },
                {
                    xtype: 'button',
                    itemId: 'update',
                    ui: 'default-toolbar-small',
                    text: i18n.getKey('升级'),
                    cls: 'a-btn',
                    border: false,
                    hidden: !canUpgradeModifyVersion,
                    handler: function (btn) {
                        var recordId = record.get('id');
                        var clazz = record.get('clazz');
                        JSShowJsonData('', '版本升级备注信息', {
                            vtype: null,
                            allowBlank: false,
                            emptyText: '该次版本升级的原因,备注信息',
                            value: null,
                        }, {
                            width: 450,
                            height: 200,
                            bbar: {
                                xtype: 'bottomtoolbar',
                                saveBtnCfg: {
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        var textarea = win.getComponent('JSONTextarea');
                                        if (textarea.isValid()) {
                                            var url = adminPath + 'api/productConfigs/upgradeModifyVersion';
                                            JSAjaxRequest(url, 'PUT', false, {
                                                "config": {
                                                    "id": recordId,
                                                    "clazz": clazz
                                                },
                                                "remark": textarea.getValue()
                                            }, '迭代版本成功', function (require, success, response) {
                                                store.load();
                                                win.close();
                                            }, true);
                                        }
                                    }
                                }
                            }
                        });
                    }
                },
                {
                    xtype: 'button',
                    itemId: 'history',
                    ui: 'default-toolbar-small',
                    cls: 'a-btn',
                    hidden: value <= 1,
                    text: i18n.getKey('操作历史'),
                    border: false,
                    handler: function (btn) {
                        var recordId = record.get('id');
                        var clazz = record.get('clazz');
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            layout: 'fit',
                            width: 600,
                            minHeight: 200,
                            maxHeight: 450,
                            title: '操作历史',
                            items: [
                                {
                                    xtype: 'grid',
                                    columns: [
                                        {
                                            xtype: 'rownumberer'
                                        },
                                        {
                                            text: '操作人',
                                            width: 150,
                                            dataIndex: 'operator'
                                        },
                                        {
                                            text: '操作时间',
                                            width: 150,
                                            dataIndex: 'operateDate',
                                            renderer: function (value, metadata, record) {
                                                metadata.style = "color: gray";
                                                value = Ext.Date.format(new Date(value), 'Y/m/d H:i');
                                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                                return '<div style="white-space:normal;">' + value + '</div>';
                                            }
                                        }, {
                                            xtype: 'auto_bread_word_column',
                                            text: '备注',
                                            dataIndex: 'remark',
                                            flex: 1,
                                        }
                                    ],
                                    autoScroll: true,
                                    store: {
                                        xtype: 'store',
                                        autoLoad: true,
                                        fields: ['operator', 'operateDate', 'remark'],
                                        proxy: {
                                            type: 'uxrest',
                                            url: adminPath + `api/productConfigs/upgradeModifyVersionLogs?id=${recordId}&clazz=${clazz}`,
                                            reader: {
                                                type: 'json',
                                                root: 'data'
                                            }
                                        },
                                    }
                                }
                            ]
                        });
                        win.show();
                    }
                },
            ]
        }
    },
})