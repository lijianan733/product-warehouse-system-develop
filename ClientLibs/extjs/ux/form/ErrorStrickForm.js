//带有置顶错误消息显示的form panel
Ext.define('Ext.ux.form.ErrorStrickForm', {
    extend: 'Ext.form.Panel',
    alias: 'widget.errorstrickform',
    /*
        bodyStyle: 'padding-top:10px',
    */
    autoScroll: true,
    isValidForItems: false,//是否校验时用item.forEach来处理
    initComponent: function () {
        var me = this;

        me.dockedItems = [{
            xtype: 'panel',
            itemId: 'errorMsg',
            hidden: true,
            border: false,
            bodyStyle: 'background-color: #F3D6D6',
            dock: 'top'
        }];

        me.callParent(arguments);
        me.msgPanel = me.getComponent('errorMsg');
    },
    /**
     * 清除提示信息
     */
    clearErrorMsg: function () {
        this.msgPanel.hide();
    },
    isValid: function () {
        this.msgPanel.hide();
        if (this.isValidForItems == true) {//以form.items.items为遍历
            var isValid = true,
                errors = {};
            this.items.items.forEach(function (f) {
                if (!f.isValid()) {
                    var errorInfo = f.getErrors();
                    if (Ext.isObject(errorInfo) && !Ext.Object.isEmpty(errorInfo)) {//处理uxfieldContainer的错误信息
                        errors = Ext.Object.merge(errors, errorInfo);
                    } else {
                        errors[f.getFieldLabel()] = errorInfo;
                    }
                    isValid = false;

                }
            });
            isValid ? null : this.showErrors(errors);
            return isValid;
        } else {//以form.getFields为遍历
            var isValid = this.callParent(arguments),
                errors = {};
            if (!isValid) {
                this.form.getFields().each(function (f) {
                    if (!f.isValid()) {
                        errors[f.getFieldLabel()] = f.getErrors();
                    }
                });
            }
            isValid ? null : this.showErrors(errors);
            return isValid;
        }
    },


    /**
     * 在信息面板显示错误信息
     * @method showErrors
     * @param {Object} errors {错误:错误信息...}
     */
    showErrors: function (errors) {
        var me = this;
        var html = me.getErrHtml(errors);
        me.msgPanel.update(html);
        me.msgPanel.show();
    },

    getErrHtml: function (errs) {
        var me = this;
        var html = "<ul style='color:#BA1717'>";

        function renderLi(arr) {
            var ret = "";
            for (var i = 0; i < arr.length; i++) {
                ret += "<span>" + arr[i] + "</span>";
            }
            return ret;
        };

        function findField(name) {
            return me.getFields().findBy(function (f) {
                return f.getName().match(new RegExp(name + '$'));
            });
        }

        if (Ext.isString(errs)) {
            Ext.Array.forEach(errs.split('|'), function (e) {
                if (!Ext.isEmpty(e)) {
                    var f = e.split(':');
                    if (f.length > 1) {
                        var t = f[0],
                            field = findField(t);
                        if (field) {
                            t = field.getFieldLabel();
                            field.setActiveError(f[1]);
                        }
                        html += "<li>" + t + ":<span>" + f[1] + "</span></li>";
                    } else
                        html += "<li><span>" + e + "</span></li>";
                }
            });
        } else {
            for (var v in errs) {
                if (!Ext.isEmpty(errs[v])) {
                    html += "<li>" + v + ":<span>" + renderLi(errs[v]) + "</span></li>";
                }
            }
        }
        html += "</ul>";
        return html;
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
                field.on('afterrender', function (item) {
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
    }
})
