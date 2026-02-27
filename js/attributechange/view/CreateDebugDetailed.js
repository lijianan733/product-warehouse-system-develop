/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.view.CreateDebugDetailed', {
    extend: 'Ext.Viewport',
    alias: 'widget.createDebugDetailed',
    layout: 'fit',
    type: null,
    initComponent: function () {
        var me = this,
            {type} = me,
            controller = Ext.create('CGP.attributechange.controller.Controller'),
            defaultValue = Ext.create('CGP.attributechange.default.DebugDetailedDefault'),
            {config} = defaultValue;

        var {
            productId,
            attributeId,
            versionedAttributeId
        } = config;


        var latestData = controller.getLatestData(productId, versionedAttributeId),
            attrsModifyOperationsId = latestData?._id || 55743380,//
            {status, auditor, auditDate} = latestData;

        /*status = 'COMPLETED';
        auditor = '30774921';
        auditDate = 1701329524898*/

        var isSuccess = status === 'COMPLETED',
            store = Ext.create('CGP.attributechange.store.DebugDetailedStore', {
                attrsModifyOperationsId: attrsModifyOperationsId,
                params: {
                    sort: Ext.JSON.encode([{"property": "operateDate", "direction": "DESC"}])
                }
            });

        me.items = [
            {
                xtype: 'tabpanel',
                itemId: 'tabpanel',
                items: [
                    {
                        xtype: 'panel',
                        itemId: 'panel',
                        layout: 'fit',
                        title: i18n.getKey('调试任务'),
                        tbar: {
                            items: [
                                {
                                    xtype: 'displayfield',
                                    itemId: 'status',
                                    fieldLabel: i18n.getKey('状态'),
                                    labelWidth: 40,
                                    value: status,
                                    renderer: function (value) {
                                        const colorGather = {
                                                FAILURE: {
                                                    color: 'red',
                                                    text: '失败'
                                                },
                                                COMPLETED: {
                                                    color: 'green',
                                                    text: '成功'
                                                },
                                                MODIFYING: {
                                                    color: 'orange',
                                                    text: '编辑中'
                                                },
                                            },
                                            {text, color} = colorGather[value];

                                        return JSCreateFont(color, true, text);
                                    },
                                    listeners: {
                                        change: function (comp, newValue) {
                                            var tbar = comp.ownerCt,
                                                audioPass = tbar.getComponent('audioPass'),
                                                audioInfo = tbar.getComponent('audioInfo');
                                            if (newValue === 'success') {
                                                audioPass.setVisible(false);
                                                audioInfo.setVisible(true);
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'audioPass',
                                    margin: '0 5 0 25',
                                    text: i18n.getKey('审核通过'),
                                    hidden: isSuccess,
                                    handler: function (btn) {
                                        var tbar = btn.ownerCt,
                                            url = `${adminPath}api/attrsModifyOperations/${attrsModifyOperationsId}/complete`,
                                            statusComp = tbar.getComponent('status'),
                                            audioInfo = tbar.getComponent('audioInfo');

                                        // 待请求
                                        Ext.Msg.confirm('提示', '是否通过此次变更操作？', function (selector) {
                                            if (selector === 'yes') {
                                                controller.asyncEditQuery(url, {}, true, function (require, success, response) {
                                                    if (success) {
                                                        var responseText = Ext.JSON.decode(response.responseText);
                                                        if (responseText.success) {
                                                            statusComp.setValue('COMPLETED');
                                                            audioInfo.auditInfo = responseText.data;
                                                            btn.setVisible(false);
                                                            audioInfo.setVisible(true);
                                                        }
                                                    }
                                                })
                                            }
                                        });
                                    }
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'audioInfo',
                                    margin: '0 5 0 25',
                                    text: i18n.getKey('审核信息'),
                                    auditInfo: {
                                        auditor,
                                        auditDate,
                                    },
                                    hidden: !isSuccess,
                                    handler: function (btn) {
                                        var tbar = btn.ownerCt,
                                            {auditInfo} = btn,
                                            statusComp = tbar.getComponent('status'),
                                            status = statusComp.getValue(),
                                            newIsSuccess = status === 'success',
                                            {
                                                auditor,
                                                auditDate,
                                            } = auditInfo,
                                            newAuditDate = controller.getEndTime(auditDate);

                                        controller.createAudioInfo('审核信息', [
                                            `${auditor} 于 ${newAuditDate} 审核通过此次调试任务!`
                                        ])
                                    }
                                },
                            ]
                        },
                        items: [
                            {
                                xtype: 'grid',
                                itemId: 'grid',
                                header: false,
                                store: store,
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                        width: 45
                                    },
                                    {
                                        text: i18n.getKey('操作人'),
                                        minWidth: 200,
                                        dataIndex: 'operator',
                                    },
                                    {
                                        text: i18n.getKey('操作内容'),
                                        dataIndex: 'details',
                                        sortable: false,
                                        minWidth: 300,
                                        renderer: function (value, metaData, record) {
                                            const result = [],
                                                attribute = record.get('attribute'),
                                                operate = record.get('operate');
                                            if (value?.length) {
                                                value.forEach(item => {
                                                    Object.keys(item).forEach(objItem => {
                                                        if (objItem === 'options') {
                                                            var valueArray = [],
                                                                {options, clazz} = item,
                                                                clazzGather = {
                                                                    'com.qpp.cgp.domain.product.attribute.modify.AddOptions': '添加',
                                                                    'com.qpp.cgp.domain.product.attribute.modify.DelOptions': '删除'
                                                                }
                                                            options.forEach(item => {
                                                                valueArray.push(item?.displayValue);
                                                            })
                                                            var resultValue = valueArray.join(',');

                                                            result.push({
                                                                title: clazzGather[clazz] + '属性选项',
                                                                value: resultValue
                                                            })
                                                        }
                                                    })
                                                })
                                                return JSCreateHTMLTable(result);
                                            } else {
                                                const operateGather = {
                                                        'ADD': '添加',
                                                        'UPDATE': '变更',
                                                        'DELETE': '删除'
                                                    },
                                                    operateText = operateGather[operate],
                                                    displayName = attribute?.displayName;
                                                return `${operateText}属性: ${displayName}`
                                            }
                                        }
                                    },
                                    {
                                        xtype: "componentcolumn",
                                        dataIndex: 'attrsModifyOperation',
                                        text: i18n.getKey('影响列表'),
                                        minWidth: 200,
                                        renderer: function (value, metaData, record, row, col, store, view) {
                                            const operator = record.get('operator'),
                                                id = record.get('_id'),
                                                operateDate = record.get('operateDate'),
                                                detailsV2 = record.get('detailsV2'),
                                                materialMappingConfigConflictCount = record.get('materialMappingConfigConflictCount'),
                                                productMappingConfigConflictCount = record.get('productMappingConfigConflictCount')
                                            ;

                                            const isEmpty = !materialMappingConfigConflictCount && !productMappingConfigConflictCount,
                                                items = [
                                                    {
                                                        xtype: 'container',
                                                        defaults: {
                                                            xtype: 'displayfield',
                                                            labelWidth: 60
                                                        },
                                                        items: [
                                                            {
                                                                fieldLabel: i18n.getKey('属性映射'),
                                                                value: productMappingConfigConflictCount
                                                            },
                                                            {
                                                                fieldLabel: i18n.getKey('物料映射'),
                                                                value: materialMappingConfigConflictCount
                                                            }
                                                        ]
                                                    },
                                                    {
                                                        xtype: 'atag_displayfield',
                                                        value: '<a href="#" style="color: #551aa9">查看</a>',
                                                        margin: '15 10 0 10',
                                                        tooltip: '查看_影响列表',
                                                        hidden: !productMappingConfigConflictCount && !materialMappingConfigConflictCount,
                                                        clickHandler: function () {
                                                            const tabpanel = me.getComponent('tabpanel'),
                                                                tabPage = tabpanel.getComponent('create_affect_list'),
                                                                operatorInfo = `${operator}于 ${operateDate} ${detailsV2}`,
                                                                page = {
                                                                    id: 'create_affect_list',
                                                                    itemId: 'create_affect_list',
                                                                    title: i18n.getKey(`影响列表(${detailsV2})`),
                                                                    html: '<iframe id="create_affect_list" src="' + path + 'partials/attributechange/affectList.html' +
                                                                        '?type=operatorHistoryList' +
                                                                        '&id=' + id +
                                                                        '&productId=' + productId +
                                                                        '&attributeVersionId=' + versionedAttributeId +
                                                                        // '&affectTargetId=' + affectTargetId +
                                                                        '&attrsModifyOperationsId=' + attrsModifyOperationsId +
                                                                        '&operatorInfo=' + operatorInfo + '" width="100%" height="100%" frameBorder="0"></iframe>',
                                                                    closable: true
                                                                };

                                                            tabPage && tabpanel.remove(tabPage);
                                                            const newTabPage = tabpanel.add(page);
                                                            tabpanel.setActiveTab(newTabPage);
                                                        }
                                                    }
                                                ],
                                                isEmptyItems = [
                                                    {
                                                        xtype: 'displayfield',
                                                        value: JSCreateFont('green', true, '无', 15)
                                                    }
                                                ]
                                            return {
                                                xtype: 'container',
                                                layout: 'hbox',
                                                width: '100%',
                                                items: isEmpty ? isEmptyItems : items
                                            }
                                        }
                                    },
                                    {
                                        text: i18n.getKey('操作时间'),
                                        dataIndex: 'operateDate',
                                        flex: 1,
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
                    {
                        id: 'create_all_affect_list',
                        itemId: 'create_all_affect_list',
                        title: i18n.getKey('影响列表<所有>'),
                        html: '<iframe id="create_all_affect_list" src="' + path + 'partials/attributechange/affectList.html' +
                            '?type=operatorHistoryAllList' +
                            '&productId=' + productId +
                            '&attributeVersionId=' + versionedAttributeId +
                            '&attrsModifyOperationsId=' + attrsModifyOperationsId +
                            '" width="100%" height="100%" frameBorder="0"></iframe>',
                        closable: false
                    },
                ]
            },
        ];
        me.callParent();
        me.on('afterrender', function (comp) {
            if (type === 'check') {
                const tabpanel = me.getComponent('tabpanel'),
                    panel = tabpanel.getComponent('create_all_affect_list');

                tabpanel.setActiveTab(panel);
            }
        })
    },
})