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

    var controller = Ext.create('CGP.compose.jobdirective.controller.Controller');
    var taskController = Ext.create('CGP.compose.jobtask.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('jobtask'),
        block: 'compose/jobtask',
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
            store: Ext.create("CGP.compose.jobtask.store.JobTask"),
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
                    xtype: 'componentcolumn',
                    itemId: '_id',
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看详情"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" id="click-jobTask" style="color: blue">' + value + '</a>',
                            listeners: {
                                render: function (display) {
                                    var clickElement = document.getElementById('click-jobTask');
                                    clickElement.addEventListener('click', function () {
                                        JSOpen({
                                            id: 'jobTaskDetails',
                                            itemId: "jobTask",
                                            url: path + 'partials/compose/jobtask/details.html?id=' + record.get('_id'),
                                            layout: 'fit',
                                            title: i18n.getKey('jobTask') + "(" + record.get('_id') + ")"
                                        });
                                    });
                                }
                            }
                        }
                    }
                },
                {
                    sortable: false,
                    text: i18n.getKey('operation'),
                    width: 110,
                    autoSizeColumn: false,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record, row, col, store) {
                        var clazz = record.get('clazz');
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
                                                    taskController.setStatus(record, store);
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
                    text: i18n.getKey('singleJobConfig') + 'Id',
                    dataIndex: 'singleJobConfigId',
                    xtype: 'gridcolumn',
                    itemId: 'singleJobConfigId',
                    width: 120,
                    sortable: true
                },
                {
                    text: i18n.getKey('jobType'),
                    dataIndex: 'jobType',
                    xtype: 'gridcolumn',
                    itemId: 'jobType',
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
                            layout: 'column',
                            items: [
                                {
                                    xtype: 'displayfield',
                                    value: value
                                },
                                {
                                    xtype: 'displayfield',
                                    hidden: controller.showRetry(record.get('status'),record.get('modifiedRecords')),
                                    value: '<a href="#" id="click-retry" style="color: blue">'+i18n.getKey('retry')+'</a>',
                                    listeners: {
                                        render: function (display) {
                                            var clickElement = document.getElementById('click-retry');
                                            clickElement.addEventListener('click', function () {
                                                taskController.setStatus(record,store);
                                            });
                                        }
                                    }
                                }
                            ]
                        };
                        return comp;
                    }
                },
                {
                    text: i18n.getKey('jobBatchId'),
                    dataIndex: 'jobBatchIds',
                    xtype: 'gridcolumn',
                    itemId: 'jobBatchIds',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        var val = value.toString();
                        metadata.tdAttr = 'data-qtip="' + val + '"';
                        return val;
                    }
                },
                {
                    text: i18n.getKey('impression'),
                    dataIndex: 'impressions',
                    xtype: 'gridcolumn',
                    itemId: 'impressions',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        var val = value.length;
                        metadata.tdAttr = 'data-qtip="' + val + '"';
                        return val;
                    }
                },
                {
                    text: i18n.getKey('document'),
                    dataIndex: 'documents',
                    xtype: 'gridcolumn',
                    itemId: 'documents',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        var val = value.length;
                        metadata.tdAttr = 'data-qtip="' + val + '"';
                        return val;
                    }
                }
            ]
        },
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
                    itemId: 'jobType',
                    name: 'jobType',
                    xtype: 'combobox',
                    editable: true,
                    displayField: 'displayName',
                    valueField: 'value',
                    store: new Ext.data.Store({
                        fields: ['value', 'displayName'],
                        data: [
                            {
                                value: 'CMYK',
                                display: 'CMYK'
                            }, {
                                value: 'DIECUT',
                                display: 'DIECUT'
                            }, {
                                value: 'SCODIX',
                                display: 'SCODIX'
                            }, {
                                value: 'FOIL',
                                display: 'FOIL'
                            }, {
                                value: 'LASTER',
                                display: 'LASTER'
                            }, {
                                value: 'LED',
                                display: 'LED'
                            }, {
                                value: 'PREVIEW',
                                display: 'PREVIEW'
                            }, {
                                value: 'VIEW',
                                display: 'VIEW'
                            }
                        ]
                    }),
                    value: '',
                    fieldLabel: i18n.getKey('jobType')
                },
                {

                    xtype: 'numberfield',
                    itemId: 'jobBatchIds',
                    name: 'jobBatchIds',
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
            ]
        }
    });
});
