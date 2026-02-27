/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.ContextVariables', {
    extend: 'Ext.grid.Panel',
    viewConfig: {
        enableTextSelection: true,
        markDirty: false//标识修改的字段
    },
    title: i18n.getKey('contextVariables'),
    isReadOnly: false,
    itemId: 'contextVariables',
    store: Ext.create('Ext.data.Store', {
        autoSync: true,
        fields: ['key',
            {
                name: 'value',
                type: 'object'
            },
            {
                name: 'clazz',
                type: 'string',
                value: 'com.qpp.qris.eds.context.variables.KeyValuePair'
            }],
        data: [],
        proxy: {
            type: 'memory'
        }
    }),
    mmtId: null,
    selType: 'checkboxmodel',
    createOrEdit: 'create',
    unSetValueKey: null,//未设置值的属性数组
    outerContext: null,//导入的上下文属性数组
    isValid: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
        var rawData = controller.getOuterContext(me.mmtId);
        me.outerContext = me.outerContext || new Ext.util.MixedCollection();
        for (var i = 0; i < rawData.length; i++) {
            var item = rawData[i];
            me.outerContext.add(item.key, null);
        }
        var unAddContextArray = controller.localDataCompareWidthOuterContext(me, me.outerContext);
        if (unAddContextArray.length > 0) {//页面未渲染，有未添加的属性
            me.ownerCt.setActiveTab(me);
            var unSetValueKey = [];
            for (var i = 0; i < unAddContextArray.length; i++) {
                unSetValueKey.push(unAddContextArray[i].key);
            }
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('以下上下文属性：\n' + unSetValueKey.toString() + '\n未设置值'));
            return false;
        }
        var result = me.getValues();
        if (result == false) {
            me.ownerCt.setActiveTab(me);
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('以下上下文属性：\n' + me.unSetValueKey.toString() + '\n未设置值'));
            return false;
        } else {
            return true;
        }
    },
    getValues: function () {
        var me = this;
        me.createOrEdit = 'edit';
        me.unSetValueKey = [];
        if (me.store.getCount() > 0) {
            var result = [];
            for (var i = 0; i < me.store.getCount(); i++) {
                var item = me.store.getAt(i).getData();
                if (!Ext.isEmpty(item.value)) {
                    result.push(item);
                } else {
                    me.unSetValueKey.push(item.key)
                }
            }
            if (me.unSetValueKey.length > 0) {
                return false;
            }
            return {
                contextVariables: result
            };
        } else {
            return {};
        }
    },
    setValue: function (data) {
        var me = this;
        me.createOrEdit = 'edit';
        if (data && data['contextVariables']) {
            me.store.proxy.data = data['contextVariables'];
            me.store.load();
        }
    },

    initComponent: function () {
        var me = this;
        me.tbar = [
            {
                text: i18n.getKey('create'),
                iconCls: 'icon_create',
                disabled: me.isReadOnly,
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var win = Ext.create('CGP.mmaterialprocess.mbommapping.view.CreateContextVariablesWin', {
                        record: null,
                        grid: grid
                    });
                    win.show();
                }
            }
        ];
        me.columns = [
            {
                xtype: 'rownumberer',
                width: 50,
                tdCls: 'vertical-middle'

            },
            {
                xtype: 'actioncolumn',
                width: 50,
                items: [
                    {
                        iconCls: 'icon_edit icon_margin',  // Use a URL in the icon config
                        tooltip: 'Edit',
                        handler: function (gridview, rowIndex, colIndex, a, b, record) {
                            var grid = gridview.ownerCt;
                            var win = Ext.create('CGP.mmaterialprocess.mbommapping.view.CreateContextVariablesWin', {
                                record: record,
                                grid: grid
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
                            var constraintId = record.getId();
                            if (me.outerContext.containsKey(record.get('key'))) {
                                Ext.Msg.confirm('提示', '该属性为导入的上下文属性，不能删除');
                                return;
                            }
                            Ext.Msg.confirm('提示', '确定删除？', function (id) {
                                if (id === 'yes') {
                                    var selectRecord = record;
                                    me.store.remove(selectRecord);
                                }
                            });

                            function callback(id) {
                                if (id === 'yes') {
                                }
                            }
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
                text: i18n.getKey('value'),
                flex: 1,
                canChangeValue: !me.isReadOnly
            }
        ];
        me.callParent();
    },
    refreshData: function (data) {
        var me = this;
        me.setValue(data);
    },
    listeners: {
        'afterrender': function (grid) {
            grid.outerContext = grid.outerContext || new Ext.util.MixedCollection();
            var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
            var rawData = [];
            for (var i = 0; i < rawData.length; i++) {
                var item = rawData[i];
                grid.outerContext.add(item.key, null);
            }
            if (grid.createOrEdit == 'create') {//为新建时，加载初始的外部变量
                grid.store.loadData(rawData);
            } else {//处理新加了上下文变量的情况
                var unAddOuterContextArray = [];//未添加的外部变量数组
                unAddOuterContextArray = controller.localDataCompareWidthOuterContext(grid, grid.outerContext);//获取到未添加的必须配置的上下变量
                grid.store.proxy.data = grid.store.proxy.data.concat(unAddOuterContextArray);
                grid.store.load();
            }
        }
    }
});
