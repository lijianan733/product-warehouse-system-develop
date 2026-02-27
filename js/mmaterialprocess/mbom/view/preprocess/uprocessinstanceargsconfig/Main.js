/**
 * Created by nan on 2020/3/5.
 */

Ext.onReady(function () {
    var mmtId = JSGetQueryString('mmtId');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var store = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.store.UProcessInstanceArgsConfigStore', {
        autoLoad: true,
        params: {
            filter: Ext.JSON.encode([{
                name: 'mmtId',
                type: 'string',
                value: mmtId
            }])
        },
    });
    // 创建一个GridPage控件
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('UProcessInstanceArgsConfig'),
        block: 'mbom/view/preprocess/uprocessinstanceargsconfig',
        // 编辑页面
        editPage: 'edit.html',
        isReadOnly: isReadOnly,
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: 'UProcessInstanceArgsConfig_edit',
                        url: path + 'partials/mmaterialprocess/' + 'mbom/view/preprocess/uprocessinstanceargsconfig/edit.html' +
                            '?mmtId=' + mmtId,
                        title: i18n.getKey('create') + i18n.getKey('UProcessInstanceArgsConfig'),
                        refresh: true
                    });
                }
            }
        },
        gridCfg: {
            editActionHandler: function (grid, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                JSOpen({
                    id: 'UProcessInstanceArgsConfig_edit',
                    url: path + 'partials/mmaterialprocess/' + 'mbom/view/preprocess/uprocessinstanceargsconfig/edit.html' +
                        '?mmtId=' + mmtId +
                        '&recordId=' + record.getId() +
                        '&isReadOnly=' + isReadOnly,
                    title: (isReadOnly ? i18n.getKey('check') : i18n.getKey('edit')) + i18n.getKey('UProcessInstanceArgsConfig'),
                    refresh: true
                });
            },
            // store是指store.js
            store: store,
            frame: false,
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
                itemId: 'description',
                width: 250,
            }, {
                text: i18n.getKey('technology'),
                dataIndex: 'tech',
                itemId: 'tech',
                width: 200,
                renderer: function (value, metadata, record) {
                    return value.name + '(' + value._id + ')';
                }
            }, {
                text: i18n.getKey('args'),
                dataIndex: 'args',
                itemId: 'args',
                flex: 1,
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip="查看' + i18n.getKey('args') + '"';
                    return {
                        xtype: 'displayfield',
                        value: '<a style="color: blue" href="#">' + i18n.getKey('check') + i18n.getKey('args') + '</a>',
                        listeners: {
                            render: function (display) {
                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                ela.on("click", function () {
                                    Ext.create('Ext.window.Window', {
                                        modal: true,
                                        constrain: true,
                                        layout: 'fit',
                                        title: i18n.getKey('check') + i18n.getKey('args'),
                                        items: [{
                                            xtype: 'grid',
                                            autoScroll: true,
                                            width: 500,
                                            height: 250,
                                            store: Ext.create('Ext.data.Store', {
                                                autoSync: true,
                                                fields: [
                                                    {name: 'key', type: 'string'},
                                                    {name: 'value', type: 'object'},
                                                    {name: 'description', type: 'string'}
                                                ],
                                                data: value
                                            }),
                                            columns: [
                                                {
                                                    xtype: 'rownumberer',
                                                    tdCls: 'vertical-middle'
                                                },
                                                {
                                                    dataIndex: 'key',
                                                    tdCls: 'vertical-middle',
                                                    flex: 1,
                                                    itemId: 'key',
                                                    text: i18n.getKey('key')
                                                },
                                                {
                                                    xtype: 'valueexcomponentcolumn',
                                                    dataIndex: 'value',
                                                    tdCls: 'vertical-middle',
                                                    itemId: 'value',
                                                    flex: 1,
                                                    nullCanEdit: false,//在渲染时，如果valueEx值为null,是否返回null，还是一个编辑的按钮
                                                    canChangeValue: false,//是否可以通过编辑改变record的值
                                                    text: i18n.getKey('value')
                                                },
                                                {
                                                    dataIndex: 'description',
                                                    tdCls: 'vertical-middle',
                                                    itemId: 'description',
                                                    flex: 1,
                                                    text: i18n.getKey('description')
                                                },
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
