/**
 * 2018/01/04.
 * 用于统一封装好get，set方法
 *   legendItemConfig: {
                        disabledBtn: {
                            hidden: false,
                            disabled: false,
                            isUsable: true,//初始化时，是否是禁用

                        },
                        deleteBtn: {
                            hidden: false,
                            disabled: false
                        }
                    }
 */
Ext.define('Ext.ux.form.field.UxFieldSet', {
    extend: 'Ext.form.FieldSet',
    alias: 'widget.uxfieldset',
    layout: 'vbox',
    autoScroll: true,
    collapsible: false,
    labelAlign: 'top',
    defaults: {
        allowBlank: false
    },
    listeners: {},
    extraButtons: null,//额外的功能按钮,对象来存
    legendItemConfig: null,//展开，收缩后面的工具栏配置
    /**
     * 获取当前fieldSet的使用状态
     */
    getState: function () {
        var me = this;
        var disabledBtn = me.down('button[itemId=disabledBtn]');
        return disabledBtn.isUsable;
    },
    constructor: function (config) {
        var me = this;
        me.Errors = {};//记录校验后的提示信息
        me.name = config.name || 'uxfieldset';
        me.callParent(arguments);
        me.on('afterrender', function (fieldSet) {
            var me = this;
            if (me.legend) {
                var legendItems = [];
                for (var i in me.legendItemConfig) {
                    legendItems.push(me.legendItemConfig[i]);
                }
                if (legendItems.length > 0) {
                    fieldSet.legend.add(legendItems);
                }
            }
        })
    },
    initComponent: function () {
        var me = this;
        //添加自定义通用功能
        me.legendItemConfig = me.legendItemConfig || {};
        me.legendItemConfig = me.buildLegendItemConfig();
        me.callParent(arguments);
        //为所有的该组件添加滚动条控制
        JSScrollBarControl(me);
    },
    /**
     * 在这里配置拓展功能
     * @returns {{disabledBtn: (*|Object), deleteBtn: (*|Object)}}
     */
    buildLegendItemConfig: function () {
        var me = this;
        return Ext.Object.merge({
            //一个禁用和启用的按钮，用于数据可以为空的情况
            disabledBtn: Ext.Object.merge({
                xtype: 'togglebutton',
                itemId: 'disabledBtn',
                hidden: true,
                disabled: true,
                /*
                                iconCls: 'icon_cancel',
                */
                margin: '-2 0 0 5',
                /*
                                componentCls: 'btnOnlyIcon',
                                                count: 0,

                */
                isUsable: true,//初始化时，是否是禁用
                handler: function () {
                    var btn = this;
                    var fieldSet = btn.ownerCt.ownerCt;
                    fieldSet.suspendLayouts();
                    btn.isUsable = !btn.isUsable;
                    btn.value = btn.isUsable;
                    if (btn.isUsable) {
                        fieldSet.body.show();
                        fieldSet.body.setStyle({
                            display: 'block'
                        });
                    } else {
                        fieldSet.body.hide();
                        btn.currentHeight = fieldSet.body.getHeight();
                        fieldSet.body.setStyle({
                            display: 'none'
                        });
                        for (var i = 0; i < fieldSet.items.items.length; i++) {
                            var item = fieldSet.items.items[i];
                            //切换后是否清空数据
                            /* if (item.reset) {
                                 item.reset();
                             }*/
                        }
                    }
                    btn.toggleBGImage();
                    fieldSet.resumeLayouts();
                    fieldSet.ownerCt.doLayout();
                },
                listeners: {
                    afterrender: function (btn) {
                        btn.value = btn.isUsable;
                        if (btn.isUsable == false) {
                            btn.isUsable = true;
                            btn.handler(btn);
                        } else if (btn.isUsable == true) {
                            btn.toggleBGImage();
                        }
                    }
                }
            }, me.legendItemConfig.disabledBtn),
            //删除按钮
            deleteBtn: Ext.Object.merge({
                xtype: 'button',
                margin: '-2 0 0 5',
                tooltip: '删除配置',
                componentCls: 'btnOnlyIcon',
                itemId: 'deleteBtn',
                hidden: true,
                disabled: true,
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                        if (selector == 'yes') {
                            //触发修改事件
                            var container = me.ownerCt;
                            container.remove(me);
                        }
                    })
                }
            }, me.legendItemConfig.deleteBtn),
            //提示信息
            tipInfoBtn: Ext.Object.merge({
                xtype: 'button',
                margin: '-2 0 0 5',
                hidden: true,
                tooltip: '提示信息',
                componentCls: 'btnOnlyIcon',
                iconCls: 'icon_help',
            }, me.legendItemConfig.tipInfoBtn)
        }, me.extraButtons);
    },
    /**
     * 获取uxfieldcontainer中所有field的value
     * @returns {{}}
     */
    getValue: function () {
        var me = this;
        var resultSet = {};
        if (me.legend && me.legend.getComponent('disabledBtn').isUsable == false) {
            return null;
        }
        for (var i = 0; i < this.items.items.length; i++) {
            var field = this.items.items[i];
            if (field.disabled == true) {
                continue;
            }
            var val;
            if (field.diyGetValue) {
                resultSet[field.getName()] = field.diyGetValue();
            } else {
                if (field.xtype == 'gridcombo') {
                    val = field.getArrayValue();
                } else if (field.xtype == 'gridfield' || field.xtype == 'gridfieldwithcrud') {
                    if (field.isDisabled() == true) {
                        val = [];
                    } else {
                        val = field.getSubmitValue();
                    }
                } else if (field.xtype == 'singlegridcombo') {
                    val = field.getSingleValue();
                } else if (field.xtype == 'symbol') {
                    val = field.getSubmitValue();
                } else if (field.xtype == 'emailsfield') {
                    val = field.getSubmitValue();
                } else if (field.xtype == 'gridfieldselect') {
                    val = field.getSubmitValue();
                } else if (field.xtype == "backgroundfacegrid") {
                    val = field.getSubmitValue();
                } else if (field.xtype == 'radiogroup') {
                    val = field.getValue()[field.getName()];
                } else if (field.xtype == 'uxfieldcontainer') {
                    val = field.getValue();
                } else {
                    val = field.getValue();
                }
                resultSet[field.getName()] = val;
            }

        }
        return resultSet;
    },
    /**
     *
     * @param data 为已配置对象，键名为对应的field.name，值为要设置的值
     */
    setValue: function (data) {
        var me = this;
        if (Ext.isEmpty(data) && Ext.Object.isEmpty(data)) {
            data = {};
        } else {
            if (me.legend) {//对用该功能按钮的设置值控制
                if (me.legend.rendered) {
                    var disabledBtn = me.legend.getComponent('disabledBtn');
                    if (disabledBtn.hidden == false) {//有该功能
                        disabledBtn.isUsable = false;
                        disabledBtn.handler();
                    }
                } else {
                    me.legend.on('afterrender', function () {
                        var disabledBtn = me.legend.getComponent('disabledBtn');
                        if (disabledBtn.hidden == false) {//有该功能
                            disabledBtn.isUsable = false;
                            disabledBtn.handler();
                        }
                    })
                }
            }
        }
        var fields = this.items.items;
        var setValueFun = function (item, data) {
            if (item.xtype == 'gridfield' || field.xtype == 'gridfieldwithcrud') {
                item.setSubmitValue(data[item.getName()]);//通过field的name获取模型中的数据
            } else if (item.xtype == 'treecombo' && item.useRawValue) {
                item.setRawValue(data[item.getName()]);
            } else if (item.xtype == 'gridfieldselect') {
                item.setSubmitValue(data[item.getName()]);
            } else if (item.xtype == 'singlegridcombo') {
                item.setSingleValue(data[item.getName()]);
            } else if (item.xtype == 'emailsfield') {
                item.setSubmitValue(data[item.getName()]);
            } else if (item.xtype == 'radiogroup') {
                var str = item.getName();
                var object = JSON.parse('{"' + str + '":' + data[item.getName()] + ' }');
                item.setValue(object);
            } else if (item.xtype == 'symbol') {
                item.setSubmitValue(data[item.getName()]);
            } else if (item.xtype == "backgroundfacegrid") {
                item.setSubmitValue(data[item.getName()]);
            } else if (item.xtype == 'uxfieldcontainer') {
                item.setValue(data[item.getName()]);
            } else {
                item.setValue(data[item.getName()]);
            }
        }
        for (var i = 0; i < this.items.items.length; i++) {
            var field = this.items.items[i];
            if (!field.rendered) {
                field.on('render', function (item) {
                    if (item.diySetValue) {//如果有自定义的设置值方式，优先使用
                        item.diySetValue(data[item.getName()]);
                    } else {
                        setValueFun(item, data);
                    }
                });
            } else {
                if (field.diySetValue) {//如果有自定义的设置值方式，优先使用
                    field.diySetValue(data[field.getName()]);
                } else {
                    setValueFun(field, data);
                }
            }

        }
    },
    /**
     * fieldcontainer原本是没有getName方法的，定义该方法使之更类似一个field
     * @returns {config.name|*|string}
     */
    getName: function () {
        return this.name;
    },
    setReadOnly: function (readOnly) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.setReadOnly) {
                item.setReadOnly(readOnly);
            }
        }
    },
    isValid: function () {
        var me = this;
        me.Errors = {};
        var valid = true;
        if (me.hidden == true) {
            //隐藏时就不作处理
            return true;
        }
        if (me.disabled == false && (me.legend ? me.legend.getComponent('disabledBtn').isUsable : true)) {//有无启用disableBtn按钮
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (item.disabled) {
                } else {
                    if (item.isValid()) {
                    } else {
                        valid = false;
                        me.Errors[item.getFieldLabel()] = item.getErrors();
                    }
                }
            }
        }
        return valid;
    },
    getErrors: function () {
        var me = this;
        return me.Errors;
    },
    reset: function () {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.reset) {
                item.reset();
            }
        }
    },
    getFieldLabel: function () {
        return this.title;
    },
    createLegendCt: function () {
        var me = this,
            items = [],
            legend = {
                xtype: 'container',
                baseCls: me.baseCls + '-header',
                id: me.id + '-legend',
                autoEl: 'legend',
                items: items,
                ownerCt: me,
                layout: {
                    type: 'hbox',
                    align: 'middle',
                    pack: 'center'
                },
                shrinkWrap: true,
                ownerLayout: me.componentLayout
            };
        if (me.checkboxToggle) {
            items.push(me.createCheckboxCmp());
        } else if (me.collapsible) {
            items.push(me.createToggleCmp());
        }
        items.push(me.createTitleCmp());
        return legend;
    },
});


