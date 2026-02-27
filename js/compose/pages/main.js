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
        i18nblock: i18n.getKey('pages'),
        block: 'compose/pages',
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
            store: Ext.create("CGP.compose.pages.store.Page"),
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
                    text: i18n.getKey('content'),
                    dataIndex: 'content',
                    xtype: 'gridcolumn',
                    itemId: 'content',
                    width: 120,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('qty'),
                    dataIndex: 'qty',
                    xtype: 'gridcolumn',
                    itemId: 'qty',
                    width: 120,
                    sortable: true
                },
                {
                    text: i18n.getKey('width'),
                    dataIndex: 'width',
                    xtype: 'gridcolumn',
                    itemId: 'width',
                    width: 120,
                    sortable: true
                },
                {
                    text: i18n.getKey('height'),
                    dataIndex: 'height',
                    xtype: 'gridcolumn',
                    itemId: 'height',
                    width: 120,
                    sortable: true
                },
                {
                    text: i18n.getKey('status'),
                    dataIndex: 'status',
                    xtype: 'gridcolumn',
                    itemId: 'status',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        var val = value.toString();
                        metadata.tdAttr = 'data-qtip="' + val + '"';
                        return val;
                    }
                },
                {
                    text: i18n.getKey('sortOrder'),
                    dataIndex: 'sortOrder',
                    xtype: 'gridcolumn',
                    itemId: 'sortOrder',
                    width: 120,
                    sortable: true
                },
                {
                    text: i18n.getKey('batchId'),
                    dataIndex: 'batchId',
                    xtype: 'gridcolumn',
                    itemId: 'batchId',
                    width: 120,
                    renderer: function (value, metadata, record) {
                        var val = value.toString();
                        metadata.tdAttr = 'data-qtip="' + val + '"';
                        return val;
                    }
                },
                {
                    text: i18n.getKey('pageConfigId'),
                    dataIndex: 'pageConfigId',
                    xtype: 'gridcolumn',
                    itemId: 'pageConfigId',
                    width: 120,
                    sortable: true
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
                    text: i18n.getKey('file'),
                    dataIndex: 'file',
                    xtype: 'gridcolumn',
                    itemId: 'file',
                    width: 120,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('params'),
                    dataIndex: 'params',
                    xtype: 'componentcolumn',
                    itemId: 'params',
                    flex: 1,
                    minWidth: 100,
                    renderer: function (value, metadata, record) {
                        if (value) {
                            var strValue = value.length;
                            metadata.tdAttr = 'data-qtip="查看params"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#" id="click-params" style="color: blue">查看</a>',
                                listeners: {
                                    render: function (display) {
                                        var clickElement = document.getElementById('click-params');
                                        clickElement.addEventListener('click', function () {
                                            var wind = Ext.create("Ext.window.Window", {
                                                itemId: "pageParams",
                                                title: i18n.getKey('pageParams'),
                                                layout: 'fit',
                                                items: [
                                                    Ext.create('CGP.compose.pages.view.Params', {data: value})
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
                    xtype: 'numberfield',
                    itemId: 'batchId',
                    name: 'batchId',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('jobBatchId')
                },
                {
                    itemId: 'status',
                    name: 'status',
                    xtype: 'combobox',
                    editable: true,
                    displayField: 'displayName',
                    valueField: 'value',
                    store: new Ext.data.Store({
                        fields: ['value', 'displayName'],
                        data: [
                            {
                                value: 'FREE',
                                displayName: i18n.getKey('FREE')
                            },
                            {
                                value: 'USING',
                                displayName: i18n.getKey('USING')
                            },
                            {
                                value: 'USED',
                                displayName: i18n.getKey('USED')
                            },
                            {
                                value: '',
                                displayName: i18n.getKey('allType')
                            }
                        ]
                    }),
                    value: '',
                    fieldLabel: i18n.getKey('isFinished')
                },
                {
                    xtype: 'numberfield',
                    itemId: 'pageConfigId',
                    name: 'pageConfigId',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('pageConfigId')
                },
                {
                    xtype: 'numberfield',
                    itemId: 'jobConfigId',
                    name: 'jobConfigId',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('jobConfigId')
                }
            ]
        }

    });
});
