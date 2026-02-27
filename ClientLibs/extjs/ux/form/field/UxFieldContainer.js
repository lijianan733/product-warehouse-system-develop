/**
 * Created by nan on 2017/12/29.
 * 用于统一封装好get，set方法
 */
Ext.define('Ext.ux.form.field.UxFieldContainer', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.uxfieldcontainer',
    layout: 'vbox',
    labelAlign: 'top',
    defaults: {
        margin: '5 0 10 50',
        allowBlank: false
    },
    autoFitErrors: true,
    msgTarget: 'none',
    combineErrors: true,
    Error: null,
    readOnly: false,
    constructor: function (config) {
        var me = this;
        me.Errors = {};//记录校验后的提示信息
        me.name = config.name || 'uxfieldcontainer';
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.callParent(arguments);
    },
    validate: function () {
        return this.isValid();
    },
    isValid: function () {
        var me = this;
        me.Errors = {};
        var valid = true;
        if (me.disabled == false && me.allowBlank == false) {
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (item.disabled) {
                } else {
                    if (item?.isValid()) {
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
    /**
     * 获取uxfieldcontainer中所有field的value
     * @returns {{}}
     */
    getValue: function () {
        var resultSet = {};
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
    reset: function () {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.reset) {
                item.reset();
            }
        }
    },
    /**
     *
     * @param data 为已配置对象，键名为对应的field.name，值为要设置的值
     */
    setValue: function (data) {
        if (Ext.isEmpty(data) && Ext.Object.isEmpty(data)) {
            data = {};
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
    clearError: function () {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            item.clearInvalid();
        }
        me.doLayout();
    },
});


