/**
 * Created by nan on 2020/3/5.
 */

Ext.onReady(function () {
    var mmId = JSGetQueryString('mmId');
    var clazz = JSGetQueryString('clazz');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var store = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.store.RoundingPointStore', {
        autoLoad: true,
        params: {
            filter: Ext.JSON.encode([{
                name: 'mm',
                type: 'string',
                value: mmId
            }])
        }
    });
    // 创建一个GridPage控件
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('roundingPoint') + i18n.getKey('config'),
        block: 'mbom/view/preprocess/roundingpoint',
        isReadOnly: isReadOnly,
        // 编辑页面
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: 'roundingPoint_edit',
                        url: path + 'partials/mmaterialprocess/' + 'mbom/view/preprocess/roundingpoint/edit.html' +
                            '?mmId=' + mmId +
                            '&clazz=' + clazz,
                        title: i18n.getKey('create') + i18n.getKey('roundingPoint') + i18n.getKey('config'),
                        refresh: true
                    });
                }
            }
        },
        gridCfg: {
            // store是指store.js
            store: store,
            frame: false,
            editActionHandler: function (grid, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                JSOpen({
                    id: 'roundingPoint_edit',
                    url: path + 'partials/mmaterialprocess/' + 'mbom/view/preprocess/roundingpoint/edit.html' +
                        '?mmId=' + mmId +
                        '&clazz=' + clazz +
                        '&recordId=' + record.getId() +
                        '&isReadOnly=' + isReadOnly,
                    title: (isReadOnly ? i18n.getKey('check') : i18n.getKey('edit')) + i18n.getKey('roundingPoint') + i18n.getKey('config'),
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
                text: i18n.getKey('produce') + i18n.getKey('BOMItem') + i18n.getKey('id'),
                dataIndex: 'biId',
                itemId: 'biId',
                width: 250,
            }, {
                text: i18n.getKey('produce') + i18n.getKey('BOMItem') + i18n.getKey('path'),
                dataIndex: 'biPath',
                itemId: 'biPath',
                width: 250,
                xtype: 'valueexcomponentcolumn',
                nullCanEdit: false,//在渲染时，如果valueEx值为null,是否返回null，还是一个编辑的按钮
                canChangeValue: false,//是否可以通过编辑改变record的值
            }, {
                text: i18n.getKey('description'),
                dataIndex: 'description',
                width: 250,
                itemId: 'description'
            }, {
                text: i18n.getKey('optionalScopes'),
                dataIndex: 'optionalScopes',
                itemId: 'optionalScopes',
                flex: 1,
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record) {
                    console.log(value)
                    metadata.tdAttr = 'data-qtip="查看optionalScopes"';
                    return {
                        xtype: 'displayfield',
                        value: '<a href="#")>查看optionalScopes</a>',
                        listeners: {
                            render: function (display) {
                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                ela.on("click", function () {
                                    Ext.create('Ext.window.Window', {
                                        modal: true,
                                        constrain: true,
                                        layout: 'fit',
                                        title: i18n.getKey('查看optionalScopes'),
                                        items: [{
                                            xtype: 'grid',
                                            autoScroll: true,
                                            width: 700,
                                            height: 250,
                                            store: Ext.create('Ext.data.Store', {
                                                autoSync: true,
                                                fields: [
                                                    {
                                                        name: 'optionalMMs',
                                                        type: 'array'
                                                    },
                                                    {name: 'condition', type: 'object'},
                                                    {name: 'point', type: 'object'}
                                                ],
                                                data: value
                                            }),
                                            columns: [
                                                {
                                                    xtype: 'rownumberer'
                                                },
                                                {
                                                    text: i18n.getKey('condition'),
                                                    dataIndex: 'condition',
                                                    tdCls: 'vertical-middle',
                                                    width: 100,
                                                    nullCanEdit: false,
                                                    canChangeValue: false,
                                                    xtype: 'valueexcomponentcolumn'
                                                },
                                                {
                                                    text: i18n.getKey('roundingPointType'),
                                                    dataIndex: 'point',
                                                    tdCls: 'vertical-middle',
                                                    width: 200,
                                                    renderer: function (value, meteData, record) {
                                                        return value.name + '(' + value._id + ')'
                                                    }
                                                },
                                                {
                                                    text: i18n.getKey('selectableMaterials'),
                                                    dataIndex: 'optionalMMs',
                                                    tdCls: 'vertical-middle',
                                                    flex: 1,
                                                    xtype: 'componentcolumn',
                                                    renderer: function (value, mete, record, rowIndex, colIndex, store, gridView) {
                                                        var result = '';
                                                        if (value && value.length > 0) {
                                                            for (var i = 0; i < value.length; i++) {
                                                                result += value[i].name + '(' + value[i]._id + ') ,'
                                                                if (i % 2 != 0) {
                                                                    result += '<br>';
                                                                }

                                                            }
                                                            return '<div style="white-space:normal;word-wrap:break-word; overflow:hidden;">' + result + '</div>'
                                                        } else {
                                                            return '所有可选物料都计算都应取整'
                                                        }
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
