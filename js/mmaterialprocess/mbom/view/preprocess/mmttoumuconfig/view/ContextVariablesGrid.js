/**
 * Created by nan on 2019/4/23.
 * 一个自己定义的上下文和外部接口导入的上下文的集合
 * 新建时，导入外部变量
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.ContextVariablesGrid', {
    extend: 'Ext.grid.Panel',
    viewConfig: {
        enableTextSelection: true,
        markDirty: false//标识修改的字段
    },
    title: i18n.getKey('contextVariables'),
    itemId: 'contextVariablesGrid',
    isReadOnly: false,
    store: Ext.create('Ext.data.Store', {
        autoSync: true,
        fields: [
            'key',
            {
                name: 'value',
                type: 'object'
            },
            {
                name: 'description',
                type: 'string'
            },
            {
                name: 'clazz',
                type: 'string',
                value: 'com.qpp.qris.prepss.domain.mapping.KeyValuePair'
            }],
        data: [],
        proxy: {
            type: 'memory'
        }
    }),
    mmtId: null,
    createOrEdit: 'create',
    isValid: function () {
        var me = this;
        var isValid = true;
        return true;
    },
    getValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me.store.getCount(); i++) {
            result.push(me.store.getAt(i).getData());
        }
        return {
            contextVariables: result
        };
    },
    setValue: function (data) {
        var me = this;
        if (data && data['contextVariables']) {
            me.store.add(data['contextVariables']);
        }
    },
    initComponent: function () {
        var me = this;
        me.columns = [
            {
                xtype: 'rownumberer',
                width: 50,
                tdCls: 'vertical-middle'
            },
            {
                xtype: 'actioncolumn',
                width: 50,
                tdCls: 'vertical-middle',
                items: [
                    {
                        iconCls: me.isReadOnly ? 'icon_query' : 'icon_edit icon_margin',  // Use a URL in the icon config
                        tooltip: me.isReadOnly ? i18n.getKey('check') : 'Edit',
                        handler: function (gridView, rowIndex, colIndex, a, b, record) {
                            var win = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.CreateContextVariablesWin', {
                                record: record,
                                createOrEdit: 'edit',
                                isReadOnly: gridView.ownerCt.isReadOnly,
                                grid: gridView.ownerCt
                            });
                            win.show();
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        tooltip: 'Delete',
                        disabled: me.isReadOnly,
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = view.getStore();
                            Ext.Msg.confirm('提示', '确定删除？', function (id) {
                                if (id === 'yes') {
                                    var selectRecord = record;
                                    store.remove(selectRecord);
                                }
                            });
                        }
                    }
                ]
            },
            {
                xtype: 'gridcolumn',
                dataIndex: 'key',
                tdCls: 'vertical-middle',
                width: 250,
                itemId: 'key',
                text: i18n.getKey('key'),
                renderer: function (value, me, record) {
                    return value;
                }
            },
            {
                xtype: 'valueexcomponentcolumn',
                dataIndex: 'value',
                tdCls: 'vertical-middle',
                itemId: 'value',
                width: 250,
                nullCanEdit: false,//在渲染时，如果valueEx值为null,是否返回null，还是一个编辑的按钮
                canChangeValue: false,//是否可以通过编辑改变record的值
                text: i18n.getKey('value')
            },
            {
                dataIndex: 'description',
                tdCls: 'vertical-middle',
                flex: 1,
                itemId: 'description',
                text: i18n.getKey('description')
            }
        ];
        me.tbar = [
            {
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                width: 80,
                disabled: me.isReadOnly,
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var win = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.CreateContextVariablesWin', {
                        record: null,
                        createOrEdit: 'create',
                        grid: grid
                    });
                    win.show();
                }
            }
        ];
        me.callParent();
    },
    listeners: {}
})
