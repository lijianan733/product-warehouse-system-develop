/**
 * Created by nan on 2020/8/6.
 * json数据的输入和编辑,即对象类型
 * 对boolean，string，number数据展示不同的输入组件
 * 能对object节点，普通节点的key值进行修改
 */
Ext.define('Ext.ux.form.field.ObjectValueField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: ['widget.objectvaluefield', 'widget.objectvaluefield'],
    defaults: {},
    labelAlign: 'left',
    allowBlank: true,
    layout: 'fit',
    editable: false,//是否可以编辑
    jsonTreePanelConfig: {
        viewConfig: {
            enableTextSelection: true,
            stripeRows: true
        },
        showValue: true,//是否显示值列
        extraBtn: null,//[{index:int,config：{}}]新的自定义的按钮配置
        keyColumnConfig: null,//key列的配置
        valueColumnConfig: null,//value列的配置
        combineErrors: true,
    },
    initData: null,//初始化后就存后就数据
    optionalKey: null,//添加节点时，可选的节点名
    constructor: function () {
        var me = this;
        me.items = [];
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        Ext.apply(Ext.form.VTypes, {
            json: function (value) {//验证方法名
                try {
                    var a = JSON.parse(value);
                    if (Object.prototype.toString.call(a) == '[object Object]' && !Ext.Object.isEmpty(a)) {
                        return true;
                    }
                } catch (e) {
                    return false;
                }

            },
            jsonText: '非法JSON数据'
        });
        var initData = [];
        if (me.initData) {
            initData = JSJsonToTree(me.initData);
        }
        me.items = Ext.Object.merge({
            xtype: 'jsontreepanel',
            editable: true,
            store: Ext.create('Ext.data.TreeStore', {
                autoLoad: true,
                autoSync: true,
                fields: [
                    'text', 'value', 'type', 'id', 'valueType'
                ],
                root: {
                    expanded: true,
                    children: initData.children
                }
            }),
            valueColumnConfig: {},
            optionalKey: me.optionalKey,
            setReadOnly: function (readOnly) {
                var me = this;
                var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
                me.readOnly = readOnly;
                toolbar.setDisabled(readOnly);
            }
        }, me.jsonTreePanelConfig);
        me.callParent(arguments);
    },
    getValue: function () {
        var me = this;
        return me.getJsonTreePanel().getValue();
    },
    getJsonTreePanel: function () {
        var me = this;
        return me.items.items[0];
    },
    isValid: function () {
        var me = this;
        return me.getJsonTreePanel().isValid();
    },
    setValue: function (value) {
        var me = this;
        if (me.getJsonTreePanel().rendered) {
            me.getJsonTreePanel().setValue(value);
        } else {
            me.getJsonTreePanel().on('afterrender', function () {
                me.getJsonTreePanel().setValue(value);
            }, null, {
                single: true
            })
        }

    },
    getErrors: function () {
        var me = this;
        return me.getJsonTreePanel().getErrors();
    },
    setReadOnly: function (readOnly) {
        var me = this;
        me.readOnly = readOnly;
        var jsonTreePanel = me.getJsonTreePanel();
        jsonTreePanel.setReadOnly(readOnly);
    }
});

