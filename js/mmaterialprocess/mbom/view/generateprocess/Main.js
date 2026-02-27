/**
 * Created by nan on 2019/5/17.
 */
Ext.Loader.syncRequire(['CGP.common.valueExV3.ValueExComponentColumn', 'CGP.common.valueExV3.ValueExField'])
Ext.onReady(function () {
    var mmtId = JSGetQueryString('mmtId');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var recordCount = 0;//记录该mmt中配置的条数，用于生成版本
    var controller = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.controller.Controller');
    var store = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.store.GenerateProcessStore', {
        listeners: {//获取最新记录的version值
            load: {
                fn: function (store, records) {
                    if (records > 0) {
                        var lastPageStore = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.store.GenerateProcessStore', {
                            pageSize: 1,
                            autoLoad: false,
                            params: {
                                filter: Ext.JSON.encode([{
                                    name: 'mmt.idReference',
                                    type: 'string',
                                    value: mmtId
                                }])
                            },
                            listeners: {
                                load: function (store, records) {
                                    recordCount = records.pop().get('version');
                                }
                            }
                        });
                        lastPageStore.loadPage(store.totalCount);
                    }
                },
                scope: this,
                single: true
            }
        }
    });
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('generate') + i18n.getKey('Process'),
        block: 'mmaterialprocess/generateprocess',
        editPage: 'edit.html',
        isReadOnly: isReadOnly,
        tbarCfg: {
            btnCreate: {
                handler: function () {
                    JSOpen({
                        id: 'edit_generateProcess',
                        url: path + 'partials/mmaterialprocess/mbom/view/generateprocess/edit.html?mmtId=' + mmtId + '&recordCount=' + recordCount,
                        title: i18n.getKey('create') + i18n.getKey('generate') + i18n.getKey('process') + i18n.getKey('config'),
                        refresh: true
                    })
                }
            }
        },
        gridCfg: {
            store: store,
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            editActionHandler: function (view, rowIndex, colIndex, a, b, record) {//编辑按钮的操作
                var grid = view.ownerCt;
                var id = record.get('_id');
                JSOpen({
                    id: 'edit_generateProcess',
                    url: path + 'partials/mmaterialprocess/mbom/view/generateprocess/edit.html?id=' + id + '&mmtId=' + mmtId + '&recordCount=' + recordCount + '&isReadOnly=' + grid.isReadOnly,
                    title: (grid.isReadOnly ? i18n.getKey('check') : i18n.getKey('edit')) + i18n.getKey('generate') + i18n.getKey('process') + '(' + id + ')',
                    refresh: true
                })
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id'
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    itemId: 'name',
                    width: 250
                },

                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    itemId: 'description',
                    width: 250
                },
                {
                    text: i18n.getKey('clazz'),
                    dataIndex: 'clazz',
                    itemId: 'clazz',
                    width: 250,
                    renderer: function (value) {
                        if (value == 'com.qpp.qris.eds.domain.process.OptionalRouting') {
                            return i18n.getKey('processRouting') + i18n.getKey('config')
                        } else {
                            return i18n.getKey('process') + i18n.getKey('config')
                        }
                    }
                },
                {
                    text: i18n.getKey('tech'),
                    dataIndex: 'tech',
                    itemId: 'tech',
                    width: 250,
                    renderer: function (value, meta, record) {
                        return value.name + '(' + value._id + ')';
                    }
                },
                {
                    dataIndex: 'isCritical',
                    text: i18n.getKey('isCritical'),
                    flex: 5,
                    itemId: 'isCritical',
                    tdCls: 'vertical-middle',
                    maxLineCount: 3,
                    xtype: 'uxarraycolumnv2',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value.type + '"';
                        return value.type;
                    }
                },
                {
                    text: i18n.getKey('condition'),
                    dataIndex: 'condition',
                    xtype: 'componentcolumn',
                    itemId: 'condition',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看表达式"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>查看表达式</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        controller.showExpression(value.expression)
                                    });
                                }
                            }
                        };
                    }
                }/*,
                {
                    text: i18n.getKey('version'),
                    dataIndex: 'version',
                    itemId: 'version',
                    flex: 1
                }*/
            ]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'mmt.idReference',
                    xtype: 'textfield',
                    isLike: false,
                    value: mmtId,
                    hidden: true,
                    fieldLabel: i18n.getKey('mmt'),
                    itemId: 'mmt'
                },
                {
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },

                {
                    name: 'tech.idReference',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('technology') + i18n.getKey('id'),
                    itemId: 'tech'
                }
            ]
        }
    });
})
