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
        i18nblock: i18n.getKey('jobbatch'),
        block: 'compose/jobbatch',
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
            store: Ext.create("CGP.compose.jobbatch.store.JobBatch"),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                width: 80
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
                    text: i18n.getKey('orderNumber'),
                    dataIndex: 'orderNumber',
                    xtype: 'gridcolumn',
                    itemId: 'orderNumber',
                    sortable: true,
                    width: 120,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('lineItem') + "Id",
                    dataIndex: 'lineItemId',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'lineItemId',
                    sortable: true
                },
                {
                    text: i18n.getKey('sku'),
                    dataIndex: 'sku',
                    xtype: 'gridcolumn',
                    width: 200,
                    itemId: 'sku',
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('finishe') + i18n.getKey('status'),
                    dataIndex: 'isFinished',
                    xtype: 'componentcolumn',
                    itemId: 'isFinished',
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        //metadata.tdAttr = 'data-qtip="' + value + '"';
                        if (value) {
                            metadata.style = 'color:green';
                        }
                        return value ? '完成' : '未完成';
                    }
                },
                {
                    text: i18n.getKey('job') + i18n.getKey('task'),
                    dataIndex: 'jobTasks',
                    xtype: 'componentcolumn',
                    itemId: 'jobTask',
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        if (value) {
                            var strValue = value.length;
                            metadata.tdAttr = 'data-qtip="查看' + i18n.getKey('job') + i18n.getKey('task') + '"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#" id="click-jobTask" style="color: blue">' + strValue + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var clickElement = document.getElementById('click-jobTask');
                                        clickElement.addEventListener('click', function () {
                                            JSOpen({
                                                id: 'jobtaskpage',
                                                itemId: "jobTask",
                                                url: path + 'partials/compose/jobtask/main.html?jobBatchIds=' + record.get('_id'),
                                                layout: 'fit',
                                                title: i18n.getKey('jobTask')
                                            });
                                        });
                                    }
                                }
                            }
                        } else {
                            return '';
                        }
                    }
                },
                {
                    text: i18n.getKey('job') + i18n.getKey('directive'),
                    dataIndex: 'jobDirectives',
                    xtype: 'componentcolumn',
                    itemId: 'jobDirectives',
                    width: 120,
                    renderer: function (value, metadata, record) {
                        if (value) {
                            var strValue = value.length;
                            metadata.tdAttr = 'data-qtip="查看' + i18n.getKey('job') + i18n.getKey('directive') + '"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#" id="click-jobDirectives" style="color: blue">' + strValue + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var clickElement = document.getElementById('click-jobDirectives');
                                        clickElement.addEventListener('click', function () {
                                            var wind = Ext.create("Ext.window.Window", {
                                                itemId: "jobDirectivesView",
                                                title: i18n.getKey('jobDirective'),
                                                layout: 'fit',
                                                items: [
                                                    Ext.create('CGP.compose.jobbatch.view.JobDirectives', {data: value})
                                                ]
                                            });
                                            wind.show();
                                        }, false);
                                    }
                                }
                            }
                        } else {
                            return "";
                        }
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
                    name: 'orderData.orderNumber',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('orderNumber'),
                    itemId: 'orderData.orderNumber'
                },
                {
                    itemId: 'isFinished',
                    name: 'isFinished',
                    xtype: 'combobox',
                    editable: false,
                    displayField: 'displayName',
                    valueField: 'value',
                    store: new Ext.data.Store({
                        fields: ['value', 'displayName'],
                        data: [
                            {
                                value: 'true',
                                displayName: i18n.getKey('true')
                            },
                            {
                                value: 'false',
                                displayName: i18n.getKey('false')
                            },
                            {
                                value: '',
                                displayName: i18n.getKey('allType')
                            }
                        ]
                    }),
                    value: '',
                    fieldLabel: i18n.getKey('finishe') + i18n.getKey('status')
                }
            ]
        }

    });
});
