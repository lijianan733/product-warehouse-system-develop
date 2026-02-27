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
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('template'),
        block: 'compose/template',
        editPage: 'edit.html',
        //权限控制
        //accessControl: true,
        tbarCfg:{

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
            editAction:false,
            deleteAction:false,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: '_id',
                    sortable: true
                },
                {
                    text: i18n.getKey('fileName'),
                    dataIndex: 'fileName',
                    xtype: 'gridcolumn',
                    itemId: 'fileName',
                    width: 120,
                    sortable: true
                },
                {
                    text: i18n.getKey('md5'),
                    dataIndex: 'md5',
                    xtype: 'gridcolumn',
                    itemId: 'md5',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('type'),
                    dataIndex: 'type',
                    xtype: 'gridcolumn',
                    itemId: 'type',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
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
                        var val=value.toString();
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
                        var val=value.length;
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
                        var val=value.length;
                        metadata.tdAttr = 'data-qtip="' + val + '"';
                        return val;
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
                    store:new Ext.data.Store({
                        fields: ['value','displayName'],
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
                    store:new Ext.data.Store({
                        fields: ['value','displayName'],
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
                            var jobBatchId =Ext.Number.from(getQueryString('jobBatchIds'),0);
                            if (jobBatchId) {
                                comp.setValue(jobBatchId);
                            }
                        }
                    }
                }
            ]}
    });
});
