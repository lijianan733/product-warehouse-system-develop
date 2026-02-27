/**
 * Created by admin on 2019/4/10.
 */
Ext.onReady(function () {

    function getQueryString(name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
    var controller=Ext.create('CGP.compose.jobdirective.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('jobdirective'),
        block: 'compose/jobdirective',
        editPage: 'edit.html',
        //权限控制
        //accessControl: true,
        tbarCfg: {
            btnCreate: {
                disabled: true
            },
            btnDelete: {
                disabled: true
            }
        },

        gridCfg: {
            store: Ext.create("CGP.compose.jobdirective.store.JobDirective"),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            editAction: false,
            deleteAction: false,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: '_id',
                    sortable: true
                },
                {
                    sortable: false,
                    text: i18n.getKey('operation'),
                    width: 110,
                    autoSizeColumn: false,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record, row, col, store) {
                        return {
                            xtype: 'toolbar',
                            layout: 'column',
                            style: 'padding:0',
                            default: {
                                width: 100
                            },
                            items: [
                                {
                                    text: i18n.getKey('options'),
                                    width: '100%',
                                    flex: 1,
                                    menu: {
                                        xtype: 'menu',
                                        items: [
                                            {
                                                text: i18n.getKey('check') + i18n.getKey('历史记录'),
                                                disabledCls: 'menu-item-display-none',
                                                handler: function () {
                                                    controller.checkLog(record.get('modifiedRecords'));
                                                }
                                            },
                                            {
                                                text: i18n.getKey('retry'),
                                                hidden: controller.showRetry(record.get('status'),record.get('modifiedRecords')),
                                                disabledCls: 'menu-item-display-none',
                                                handler: function () {
                                                    controller.setStatus(record, store);
                                                }
                                            }
                                        ]
                                    }
                                }
                            ]
                        };
                    }
                },
                {
                    text: i18n.getKey('jobConfigId'),
                    dataIndex: 'jobConfigId',
                    xtype: 'gridcolumn',
                    itemId: 'jobConfigId',
                    width: 120,
                    sortable: true
                },
                {
                    text: i18n.getKey('jobBatchId'),
                    dataIndex: 'jobBatchId',
                    xtype: 'gridcolumn',
                    itemId: 'jobBatchId',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('status'),
                    dataIndex: 'status',
                    xtype: 'componentcolumn',
                    itemId: 'status',
                    width: 200,
                    sortable: true,
                    renderer: function (value, metadata, record, row, col, store) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        var comp = {
                            xtype: 'fieldcontainer',
                            layout:'column',
                            items: [
                                {
                                    xtype: 'displayfield',
                                    value:value
                                },
                                {
                                    xtype: 'displayfield',
                                    hidden:controller.showRetry(value,record.get('modifiedRecords')),
                                    value: '<a href="#" id="click-retry" style="color: blue">'+i18n.getKey('retry')+'</a>',
                                    listeners: {
                                        render: function (display) {
                                            var clickElement = document.getElementById('click-retry');
                                            clickElement.addEventListener('click', function () {
                                                controller.setStatus(record,store);
                                            });
                                        }
                                    }
                                }
                            ]
                        };
                        return comp;
                    }
                }
            ]},
        // 搜索框
        filterCfg: {
            defaults: {
                isLike: false
            },
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'numberfield',
                    listeners: {
                        render: function (comp) {
                            var pageContentSchemaId = getQueryString('dataSourceId');
                            if (pageContentSchemaId) {
                                comp.setValue(pageContentSchemaId);
                            }
                        }
                    },
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    itemId: 'status',
                    name: 'status',
                    xtype: 'combobox',
                    editable: false,
                    displayField: 'displayName',
                    valueField: 'value',
                    store: new Ext.data.Store({
                        fields: ['value', 'displayName'],
                        data: [
                            {
                                value: 'WAITING',
                                displayName: i18n.getKey('WAITING')
                            },
                            {
                                value: 'RUNNING',
                                displayName: i18n.getKey('RUNNING')
                            },
                            {
                                value: 'FINISHED',
                                displayName: i18n.getKey('FINISHED')
                            },
                            {
                                value: 'FAILURE',
                                displayName: i18n.getKey('FAILURE')
                            },
                            {
                                value: '',
                                displayName: i18n.getKey('allStatus')
                            }
                        ]
                    }),
                    value: '',
                    fieldLabel: i18n.getKey('status')
                },
                {

                    xtype: 'numberfield',
                    itemId: 'jobConfigId',
                    name: 'jobConfigId',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('jobConfigId'),
                    listeners: {
                        render: function (comp) {
                            var jobBatchId = Ext.Number.from(getQueryString('jobConfigId'), 0);
                            if (jobBatchId) {
                                comp.setValue(jobBatchId);
                            }
                        }
                    }
                },
                {

                    xtype: 'numberfield',
                    itemId: 'jobBatchId',
                    name: 'jobBatchId',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('jobBatchId'),
                    listeners: {
                        render: function (comp) {
                            var jobBatchId = Ext.Number.from(getQueryString('jobBatchIds'), 0);
                            if (jobBatchId) {
                                comp.setValue(jobBatchId);
                            }
                        }
                    }
                }
            ]}
    });
});
