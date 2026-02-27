/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.view.CreateChangeList', {
    extend: 'Ext.Viewport',
    alias: 'widget.createChangeList',
    layout: 'fit',
    type: null,
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.attributechange.controller.Controller'),
            defaultValue = Ext.create('CGP.attributechange.default.ChangeListDefault'),
            {config} = defaultValue;

        var {
                productId,
                versionedAttributeId
            } = config,
            store = Ext.create('CGP.attributechange.store.ChangeListStore', {
                productId: productId,
                versionedAttributeId: versionedAttributeId,
            });

        me.items = [
            {
                xtype: 'panel',
                itemId: 'panel',
                layout: 'fit',
                items: [
                    {
                        xtype: 'grid',
                        itemId: 'grid',
                        header: false,
                        minWidth: 800,
                        store: store,
                        columns: [
                            {
                                xtype: 'rownumberer',
                                tdCls: 'vertical-middle',
                                width: 45
                            },
                            {
                                xtype: 'atagcolumn',
                                text: i18n.getKey('操作'),
                                dataIndex: '_id',
                                sortable: false,
                                getDisplayName: function (value, metaData, record) {
                                    metaData.tdAttr = 'data-qtip="跳转至_调试任务详细"';
                                    const status = record.get('status') === 'COMPLETED';
                                    return status ? JSCreateFont('green', true, '已审核') : '<a href="#">详细</a>'
                                },
                                clickHandler: function (value, metadata, record) {
                                    JSOpen({
                                        id: 'debug_detailed',
                                        url: path + 'partials/attributechange/debugDetailed.html' +
                                            '?type=detail' +
                                            '&productId=' + productId +
                                            '&versionedAttributeId=' + versionedAttributeId,
                                        title: i18n.getKey(`查看_影响列表(${value})`),
                                        refresh: true
                                    });
                                },
                            },
                            {
                                xtype: "componentcolumn",
                                text: i18n.getKey('描述'),
                                dataIndex: 'description',
                                minWidth: 150,
                                width: '20%',
                                sortable: false,
                                renderer: function (value, metaData, record, row, col, store, view) {
                                    const id = record.get('_id');
                                    return {
                                        xtype: 'container',
                                        layout: 'hbox',
                                        width: '100%',
                                        margin: '5 0 0 0',
                                        items: [
                                            {
                                                xtype: 'container',
                                                items: [
                                                    {
                                                        xtype: 'displayfield',
                                                        labelWidth: 60,
                                                        value: value
                                                    },
                                                ]
                                            },
                                            {
                                                xtype: 'atag_displayfield',
                                                value: '<a href="#" style="color: #551aa9">编辑</a>',
                                                margin: '0 10 0 10',
                                                tooltip: '编辑_审核描述',
                                                clickHandler: function () {
                                                    controller.createAuditDescription(id, value, store);
                                                }
                                            }
                                        ]
                                    }
                                }
                            },
                            {
                                xtype: "componentcolumn",
                                dataIndex: '_id',
                                text: i18n.getKey('被影响配置'),
                                minWidth: 100,
                                width: '15%',
                                renderer: function (value, metaData, record, row, col, store, view) {
                                    const materialMappingConfigConflictCount = record.get('materialMappingConfigConflictCount'),
                                        productMappingConfigConflictCount = record.get('productMappingConfigConflictCount');
                                    const isEmpty = !productMappingConfigConflictCount && !materialMappingConfigConflictCount,
                                        item = [
                                            {
                                                fieldLabel: i18n.getKey('属性映射'),
                                                value: productMappingConfigConflictCount
                                            },
                                            {
                                                fieldLabel: i18n.getKey('物料映射'),
                                                value: materialMappingConfigConflictCount
                                            }
                                        ],
                                        emptyItem = [
                                            {
                                                value: JSCreateFont('green', true, '无', 15)
                                            }
                                        ]
                                    return {
                                        xtype: 'container',
                                        layout: 'hbox',
                                        width: '100%',
                                        items: [
                                            {
                                                xtype: 'container',
                                                defaults: {
                                                    xtype: 'displayfield',
                                                    labelWidth: 60
                                                },
                                                items: isEmpty ? emptyItem : item
                                            },
                                            {
                                                xtype: 'atag_displayfield',
                                                value: '<a href="#" style="color: #551aa9">查看</a>',
                                                margin: '15 10 0 10',
                                                tooltip: '查看_影响列表',
                                                hidden: isEmpty,
                                                clickHandler: function () {
                                                    var me = this;
                                                    JSOpen({
                                                        id: 'debug_detailed',
                                                        url: path + 'partials/attributechange/debugDetailed.html' +
                                                            '?type=check' +
                                                            '&id=' + value +
                                                            '&productId=' + productId +
                                                            '&versionedAttributeId=' + versionedAttributeId +
                                                            '&product=' + productMappingConfigConflictCount +
                                                            '&material=' + materialMappingConfigConflictCount,
                                                        title: i18n.getKey(`查看_影响列表(${value})`),
                                                        refresh: true
                                                    });
                                                }
                                            }
                                        ]
                                    }
                                }
                            },
                            {
                                dataIndex: 'status',
                                text: i18n.getKey('状态'),
                                minWidth: 100,
                                width: '10%',
                                renderer: function (value) {
                                    const colorGather = {
                                            COMPLETED: {
                                                color: 'green',
                                                text: '已完成'
                                            },
                                            MODIFYING: {
                                                color: 'orange',
                                                text: '编辑中'
                                            },
                                        },
                                        {text, color} = colorGather[value];
                                    return JSCreateFont(color, true, text);
                                }
                            },
                            {
                                text: i18n.getKey('创建人'),
                                minWidth: 100,
                                width: '10%',
                                dataIndex: 'creator',
                            },
                            {
                                text: i18n.getKey('创建时间'),
                                minWidth: 100,
                                width: '15%',
                                dataIndex: 'createDate',
                                renderer: function (value) {
                                    return controller.getEndTime(value);
                                }
                            },
                            {
                                xtype: 'componentcolumn',
                                text: i18n.getKey('审核信息'),
                                dataIndex: '_id',
                                sortable: false,
                                flex: 1,
                                renderer: function (value, metaData, record) {
                                    const auditor = record.get('auditor'),
                                        attrsModifyOperationsId = record.get('_id'),
                                        status = record.get('status') === 'COMPLETED',
                                        auditDate = record.get('auditDate');

                                    return {
                                        xtype: 'container',
                                        layout: 'hbox',
                                        width: '100%',
                                        items: [
                                            {
                                                xtype: 'container',
                                                itemId: 'container',
                                                hidden: !status,
                                                defaults: {
                                                    xtype: 'displayfield',
                                                    labelWidth: 60
                                                },
                                                items: [
                                                    {
                                                        fieldLabel: i18n.getKey('审核人'),
                                                        value: auditor
                                                    },
                                                    {
                                                        fieldLabel: i18n.getKey('通过时间'),
                                                        value: controller.getEndTime(auditDate)
                                                    }
                                                ]
                                            },
                                            {
                                                xtype: 'atag_displayfield',
                                                value: '<a href="#" style="color: #551aa9">审核通过</a>',
                                                margin: '15 10 0 10',
                                                tooltip: '通过审核',
                                                hidden: status,
                                                clickHandler: function () {
                                                    var me = this,
                                                        url = `${adminPath}api/attrsModifyOperations/${attrsModifyOperationsId}/complete`,
                                                        container = me.ownerCt.getComponent('container');
                                                    Ext.Msg.confirm('提示', '是否通过此次变更操作？', function (selector) {
                                                        if (selector === 'yes') {
                                                            controller.asyncEditQuery(url, {}, true, function (require, success, response) {
                                                                if (success) {
                                                                    var responseText = Ext.JSON.decode(response.responseText);
                                                                    if (responseText.success) {
                                                                        container.setVisible(true);
                                                                        me.setVisible(false);
                                                                        store.load();
                                                                    }
                                                                }
                                                            })
                                                        }
                                                    });
                                                }
                                            }
                                        ]
                                    }
                                }
                            },
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: store,
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        }
                    },
                ]
            },
        ];
        me.callParent();
    },
})