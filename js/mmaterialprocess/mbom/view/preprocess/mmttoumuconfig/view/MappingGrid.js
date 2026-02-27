/**
 * Created by nan on 2019/4/20.
 * 一个可以拖拽记录改变顺序的grid
 * 允许为空
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.MappingGrid', {
    extend: 'Ext.grid.Panel',
    itemId: 'mappingGrid',
    mmtId: null,
    title: i18n.getKey('mappingOperator'),
    isReadOnly: false,
    //校验，当前允许没有记录
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.store.getCount() > 0) {
            return true;
        } else {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('mappingOperator配置不允许为空'))
            return false;
        }
    },
    getValue: function () {
        var me = this;
        if (me.store.getCount() > 0) {
            var result = [];
            for (var i = 0; i < me.store.getCount(); i++) {
                var item = me.store.getAt(i).getData();
                item.order = i;
                result.push(item);
            }
            return {
                mappingOperators: result
            };
        } else {
            return {};
        }
    },
    setValue: function (data) {
        var me = this;
        if (data && data['mappingOperators']) {
            me.store.loadData(data['mappingOperators']);
        }
    },

    initComponent: function () {
        var me = this;
        me.tbar = [
            {
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                width: 80,
                disabled: me.isReadOnly,
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var win = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.SelectMappingOperatorTypeWindow', {
                        grid: grid,
                        mmtId: grid.mmtId
                    });
                    win.show();
                }
            }/*,
            {
                text: i18n.getKey('delete'),
                iconCls: 'icon_delete',
                width: 80,
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var selectRecords = grid.getSelectionModel().getSelection();
                    if (selectRecords.length == 0) {
                        return;
                    }
                    Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function callback(id) {
                        if (id === 'yes') {
                            grid.store.remove(selectRecords);
                        }
                    });
                }
            }*/
        ];
        me.columns = [
            {
                tdCls: 'vertical-middle',
                width: 50,
                xtype: 'rownumberer'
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
                            var win = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.EditMappingOperatorWin', {
                                grid: gridView.ownerCt,
                                record: record,
                                createOrEdit: 'edit',
                                isReadOnly: gridView.ownerCt.isReadOnly,
                                data: record.getData(),
                                mmtId: gridView.ownerCt.mmtId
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
                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function callback(id) {
                                    if (id === 'yes') {
                                        store.remove(record);
                                    }
                                }
                            )
                        }
                    }
                ]
            },
            {
                dataIndex: 'description',
                text: i18n.getKey('description'),
                tdCls: 'vertical-middle',
                width: 250
            },
            {
                dataIndex: 'clazz',
                text: i18n.getKey('type'),
                tdCls: 'vertical-middle',
                flex: 1,
                renderer: function (value, cellmeta, record, rowIndex, columnIndex, store) {
                    return i18n.getKey(value.split('.').pop());
                }
            }
        ];
        me.store = Ext.create('Ext.data.Store', {
            fields: [
                'clazz',
                {
                    name: 'predicates',
                    type: 'array'
                },
                /*  {//变成了key,value
                      name: 'content',
                      type: 'object'
                  },*/
                'mbiId',
                {
                    name: 'condition',
                    type: 'object'
                },
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'qty',
                    type: 'object'
                },
                {
                    name: 'numerator',
                    type: 'object'
                },
                {
                    name: 'denominator',
                    type: 'object'
                },
                {
                    name: 'clonedCount',
                    type: 'object'
                },
                {
                    name: 'itemContent',
                    type: 'object'
                }, {
                    name: 'itemsCount',
                    type: 'object'
                },
                {
                    name: 'isMatched',
                    type: 'object'
                },
                {
                    name: 'key',
                    type: 'string'
                }, {
                    name: 'value',
                    type: 'object'
                }
            ],
            data: []
        });
        me.callParent();
    }
})
