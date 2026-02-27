/**
 * Created by nan on 2019/4/23.
 * 一个自己定义的上下文和外部接口导入的上下文的集合
 * 新建时，导入外部变量
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.ContextVariablesGrid', {
    extend: 'Ext.grid.Panel',
    viewConfig: {
        enableTextSelection: true,
        markDirty: false//标识修改的字段
    },
    title: i18n.getKey('contextVariables'),
    itemId: 'contextVariablesGrid',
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
        var rawData = [];/*controller.getOuterContext(me.mmtId);*/
        me.outerContext = me.outerContext || new Ext.util.MixedCollection();
        for (var i = 0; i < rawData.length; i++) {
            var item = rawData[i];
            me.outerContext.add(item.key, null);
        }
        var unAddContextArray = controller.localDataCompareWidthOuterContext(me, me.outerContext);
        if (me.rendered == false && unAddContextArray.length > 0) {//页面未渲染，有未添加的属性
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
    loadOuterContext: function () {//导入外部配置好的上下文
        var grid = this;
        var baseInfoForm = grid.ownerCt.getComponent('baseInfoForm');
        var mmtId = baseInfoForm.getComponent('mmtId').getValue();
        grid.outerContext = grid.outerContext || new Ext.util.MixedCollection();
        var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
        var rawData = []/* controller.getOuterContext(mmtId)*/;
        for (var i = 0; i < rawData.length; i++) {
            var item = rawData[i];
            grid.outerContext.add(item.key, null);
        }
        if (grid.createOrEdit == 'create') {//为新建时，加载初始的外部变量
            grid.store.proxy.data = rawData;
            grid.store.load();
        } else {//处理新加了上下文变量的情况
            var unAddOuterContextArray = [];//未添加的外部变量数组
            unAddOuterContextArray = controller.localDataCompareWidthOuterContext(grid, grid.outerContext);//获取到未添加的必须配置的上下变量
            grid.store.proxy.data = grid.store.proxy.data.concat(unAddOuterContextArray);
            grid.store.load();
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
                        iconCls: 'icon_remove icon_margin',
                        tooltip: 'Delete',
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
                flex: 1,
                text: i18n.getKey('value')
            }
        ];
        me.callParent();
    },
    tbar: [
        {
            text: i18n.getKey('add'),
            iconCls: 'icon_add',
            width: 80,
            handler: function (btn) {
                var grid = btn.ownerCt.ownerCt;
                var win = Ext.create('CGP.mmaterialprocess.mbommapping.view.CreateContextVariablesWin', {
                    record: null,
                    grid: grid
                });
                win.show();
            }
        }/*, {
            text: i18n.getKey('查看全局变量'),
            iconCls: 'icon_check',
            width: 120,
            handler: function (btn) {
                var grid = btn.ownerCt.ownerCt;
                /!**
                 * 显示全局的上下文属性列表
                 *!/
                var win = Ext.create('Ext.window.Window', {
                    width: 500,
                    height: 500,
                    title: i18n.getKey('查看全局变量')
                });
                win.show();
            }
        }*/
    ],
    listeners: {
        'afterrender': function (grid) {
            grid.loadOuterContext();
        },
        beforeactivate: function (grid) {
            grid.getView().refresh();
        }

    }
})
