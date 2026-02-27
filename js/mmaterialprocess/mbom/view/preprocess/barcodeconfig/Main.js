/**
 * Created by nan on 2020/3/5.
 */

Ext.onReady(function () {
    // 用于下面的资源

    // 初始化资源;
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var store = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.barcodeconfig.store.BarcodeConfigStore', {
        autoLoad: true
    });

    // 创建一个GridPage控件
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('barCode') + i18n.getKey('config'),
        block: 'mbom/view/preprocess/barcodeconfig',
        isReadOnly: isReadOnly,
        // 编辑页面
        editPage: 'edit.html?mmId=' + JSGetQueryString('mmId') + '&clazz=' + JSGetQueryString('clazz'),
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: 'barCodeConfig_edit',
                        url: path + 'partials/mmaterialprocess/' + 'mbom/view/preprocess/barcodeconfig/edit.html' +
                            '?mmId=' + JSGetQueryString('mmId') +
                            '&clazz=' + JSGetQueryString('clazz'),
                        title: i18n.getKey('create') + i18n.getKey('barCode') + i18n.getKey('config'),
                        refresh: true
                    });
                }
            }
        },
        gridCfg: {
            // store是指store.js
            store: store,
            frame: false,
            editActionHandler: function (gridView, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                var grid = gridView.ownerCt;
                JSOpen({
                    id: 'barCodeConfig_edit',
                    url: path + 'partials/mmaterialprocess/' + 'mbom/view/preprocess/barcodeconfig/edit.html' +
                        '?mmId=' + JSGetQueryString('mmId') +
                        '&clazz=' + JSGetQueryString('clazz') +
                        '&recordId=' + record.getId() +
                        '&isReadOnly=' + grid.isReadOnly,
                    title: (grid.isReadOnly ? i18n.getKey('check') : i18n.getKey('edit')) + i18n.getKey('barCode') + i18n.getKey('config'),
                    refresh: true
                });
            },
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
                tdCls: 'vertical-middle'
            },
            columns: [{
                text: i18n.getKey('id'),
                dataIndex: '_id',
                itemId: 'id'
            }, {
                text: i18n.getKey('description'),
                dataIndex: 'description',
                itemId: 'description'
            }, {
                text: i18n.getKey('isMatched'),
                dataIndex: 'isMatched',
                itemId: 'isMatched',
                width: 200,
                xtype: 'valueexcomponentcolumn',
                nullCanEdit: false,//在渲染时，如果valueEx值为null,是否返回null，还是一个编辑的按钮
                canChangeValue: false,//是否可以通过编辑改变record的值
            }, {
                text: i18n.getKey('predicates'),
                dataIndex: 'predicates',
                itemId: 'predicates',
                flex: 1,
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip="查看predicates"';
                    return {
                        xtype: 'displayfield',
                        value: '<a style="color: blue" href="#">查看predicates</a>',
                        listeners: {
                            render: function (display) {
                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                ela.on("click", function () {
                                    Ext.create('Ext.window.Window', {
                                        modal: true,
                                        constrain: true,
                                        layout: 'fit',
                                        title: i18n.getKey('查看predicates'),
                                        items: [{
                                            xtype: 'grid',
                                            autoScroll: true,
                                            width: 500,
                                            height: 250,
                                            store: Ext.create('Ext.data.Store', {
                                                autoSync: true,
                                                fields: [
                                                    {
                                                        name: 'clazz',
                                                        type: 'string'
                                                    },
                                                    {name: 'condition', type: 'object'},
                                                    {name: 'barCode', type: 'object'}
                                                ],
                                                data: value
                                            }),
                                            columns: [
                                                {
                                                    xtype: 'rownumberer', tdCls: 'vertical-middle',
                                                    tdCls: 'vertical-middle'
                                                },
                                                {
                                                    text: i18n.getKey('condition'),
                                                    dataIndex: 'condition',
                                                    tdCls: 'vertical-middle',
                                                    flex: 1,
                                                    nullCanEdit: false,
                                                    canChangeValue: false,
                                                    xtype: 'valueexcomponentcolumn'
                                                },
                                                {
                                                    text: i18n.getKey('barCode'),
                                                    dataIndex: 'barCode',
                                                    tdCls: 'vertical-middle',
                                                    flex: 1,
                                                    xtype: 'componentcolumn',
                                                    renderer: function (value, mete, record, rowIndex, colIndex, store, gridView) {
                                                        var dataIndex = this.headerCt.columnManager.columns[colIndex].dataIndex;
                                                        if ((typeof value) == 'string') {
                                                            return value;
                                                        } else {
                                                            var button = {
                                                                xtype: 'button',
                                                                text: i18n.getKey('查看valueEx'),
                                                                value: value,
                                                                cls: 'a-btn',
                                                                tooltip: i18n.getKey('点击进行编辑'),
                                                                itemId: 'diyConditionExpression',
                                                                border: false,
                                                                getValue: function () {
                                                                    var me = this;
                                                                    return me.value;
                                                                },
                                                                setValue: function (value) {
                                                                    var me = this;
                                                                    me.value = value;
                                                                },
                                                                handler: function (button) {
                                                                    var valueEx = Ext.create('CGP.common.valueExV3.GroupGridTab', {
                                                                        itemId: 'diyConditionExpressionWindow',
                                                                        listeners: {
                                                                            'afterrender': function (view) {
                                                                                if (!Ext.Object.isEmpty(button.value)) {//不为一个空对象
                                                                                    view.getGridPanel().setValue(button.value.constraints);
                                                                                    view.getFormPanel().setValue(button.value);
                                                                                } else {
                                                                                    view.getGridPanel().setValue({});
                                                                                }
                                                                            }
                                                                        }
                                                                    });
                                                                    var win = Ext.create('Ext.window.Window', {
                                                                        modal: true,
                                                                        constrain: true,
                                                                        maximizable: true,
                                                                        layout: 'fit',
                                                                        width: '60%',
                                                                        height: '70%',
                                                                        title: (i18n.getKey('check') + i18n.getKey(dataIndex)),
                                                                        items: [valueEx]
                                                                    })
                                                                    win.show();
                                                                }
                                                            }
                                                            return button;
                                                        }
                                                    }
                                                },
                                                {
                                                    text: i18n.getKey('type'),
                                                    dataIndex: 'clazz',
                                                    tdCls: 'vertical-middle',
                                                    flex: 1,
                                                    renderer: function (value) {
                                                        return value.split('.').pop();
                                                    }
                                                }
                                            ]
                                        }]
                                    }).show();
                                });
                            }
                        }
                    };
                }
            }]
        },
        // 查询输入框
        filterCfg: {
            items: [{
                id: 'mm',
                name: 'mm',
                xtype: 'textfield',
                isLike: false,
                hidden: true,
                value: JSGetQueryString('MMId'),
                fieldLabel: i18n.getKey('id'),
                itemId: 'mm'
            }, {
                name: '_id',
                xtype: 'textfield',
                isLike: false,
                fieldLabel: i18n.getKey('id'),
                itemId: '_id'
            }, {
                name: 'description',
                xtype: 'textfield',
                value: JSGetQueryString('description'),
                fieldLabel: i18n.getKey('description'),
                itemId: 'description'
            }]
        }
    });
});
