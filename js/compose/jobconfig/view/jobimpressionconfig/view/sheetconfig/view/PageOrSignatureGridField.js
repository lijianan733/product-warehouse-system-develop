/**
 * @author nan
 * @date 2025/10/24
 * @description TODO
 */
Ext.Loader.syncRequire(['CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElements']);
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.PageOrSignatureGridField", {
    extend: 'Ext.ux.form.field.GridFieldExtendContainer',
    alias: 'widget.page_or_signature_gridfield',
    fieldLabel: i18n.getKey('elements'),
    allowBlank: false,//允许为空
    valueType: 'id',//规定了获取值的方式，id，idRef,默认
    valueSource: 'storeProxy',//从proxy中取值需配置该属性
    jobConfigId: null,
    diySetValue: function (data) {//page的数据在另一个库里面
        var me = this;
        if (!Ext.isEmpty(data)) {
            var idArr = data.map(function (item) {
                return item.elementTypeId;
            });
            var url = composingPath + `api/jobConfigs/${me.jobConfigId}/pagesAndSignatureTypeConfigs`;
            var result = [];
            JSAjaxRequest(url, "GET", false, null, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        result = responseText.data;
                        result = result.filter(function (item) {
                            return Ext.Array.contains(idArr, item._id);
                        });
                    }
                }
            });
            me.setSubmitValue(result);
        }
    },
    diyGetValue: function (data) {//page的数据在另一个库里面
        var me = this;
        var arr = me.getSubmitValue();
        var result = arr.map(function (item) {
            return {
                clazz: 'com.qpp.impression.domain.container.layout.floatlayout.FloatLayoutElement',
                elementTypeId: item
            }
        });
        return result;
    },
    initComponent: function () {
        var me = this;
        var localPageConfigStore = Ext.create('Ext.data.Store', {
            pageSize: 5,
            proxy: {
                type: 'pagingmemory'
            },
            fields: [
                '_id', 'name', 'format', 'clazz',
                {
                    name: 'id',
                    type: 'string',
                    convert: function (value, record) {
                        return record.get('_id');
                    }
                }
            ],
            data: []
        });

        me.store = localPageConfigStore;
        me.gridConfig = {
            store: localPageConfigStore,
            bbar: {
                xtype: 'pagingtoolbar',
                store: localPageConfigStore,
                displayInfo: true,
                emptyMsg: i18n.getKey('noData')
            },
            columns: [
                {
                    xtype: 'actioncolumn',
                    width: 40,
                    sortable: false,
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                var index = (store.currentPage - 1) * store.pageSize;
                                store.proxy.data.splice(index + rowIndex, 1);
                                store.load();
                            }
                        }
                    ]
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    width: 100,
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'pageconfigpage',
                            url: path + 'partials/compose/pageconfig/main.html?_id=' + value,
                            title: i18n.getKey('pageConfig'),
                            refresh: true
                        });
                    }
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    flex: 1
                }, {
                    text: '输出格式',
                    dataIndex: 'format',
                    width: 80,
                },
                {
                    text: '类型',
                    dataIndex: 'clazz',
                    width: 150,
                    renderer: function (value, mateData, record) {
                        return value.split('.').pop();
                    }
                }],
            tbar: [
                {
                    text: i18n.getKey('add'),
                    iconCls: 'icon_add',
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        var store = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElements', {});
                        var searchGrid = Ext.create('CGP.common.field.SearchGrid', {
                            border: false,
                            filterCfg: {
                                height: 90,
                                header: false,
                                layout: {
                                    type: 'table',
                                    columns: 2
                                },
                                items: [
                                    {
                                        name: '_id',
                                        xtype: 'numberfield',
                                        fieldLabel: i18n.getKey('id'),
                                        itemId: 'id',
                                        hideTrigger: true,
                                        isLike: false
                                    },
                                    {
                                        name: 'name',
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('name'),
                                        itemId: 'name',
                                        isLike: false
                                    },
                                    {
                                        name: 'format',
                                        xtype: 'combo',
                                        editable: false,
                                        store: Ext.create('Ext.data.Store', {
                                            fields: ['value', 'display'],
                                            data: [{
                                                value: 'SVG',
                                                display: 'SVG'
                                            }, {
                                                value: 'PDF',
                                                display: 'PDF'
                                            }]
                                        }),
                                        displayField: 'display',
                                        valueField: 'value',
                                        fieldLabel: i18n.getKey('page输出格式'),
                                        itemId: 'format'
                                    },
                                ]
                            },
                            gridCfg: {
                                store: store,
                                selType: 'checkboxmodel',
                                frame: false,
                                columnDefaults: {
                                    autoSizeColumn: true,
                                    tdCls: 'vertical-middle',
                                    width: 200
                                },
                                columns: [
                                    {
                                        text: i18n.getKey('id'),
                                        dataIndex: '_id',
                                        itemId: 'id',
                                        width: 100
                                    },
                                    {
                                        text: i18n.getKey('name'),
                                        dataIndex: 'name',
                                        itemId: 'name',
                                        flex: 1,
                                    },
                                    {
                                        text: 'page输出格式',
                                        dataIndex: 'format',
                                        itemId: 'format',
                                        width: 120
                                    },
                                ]
                            }
                        });
                        var win = Ext.create('Ext.window.Window', {
                            title: 'element',
                            modal: true,
                            constrain: true,
                            items: [
                                searchGrid
                            ],
                            bbar: {
                                xtype: 'bottomtoolbar',
                                saveBtnCfg: {
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        var searchGrid = win.items.items[0];
                                        var selection = searchGrid.grid.selectedRecords.items;
                                        for (var i = 0; i < selection.length; i++) {
                                            grid.store.proxy.data.push(selection[i].raw);
                                        }
                                        grid.store.load();
                                        win.close();
                                    }
                                }
                            },
                        });
                        win.show();
                    }
                }
            ]
        };
        me.callParent();
    },
})
