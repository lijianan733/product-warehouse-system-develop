/**
 * Created by nan on 2020/8/14.
 * 为了处理原来gridfield在渲染中存在的问题,
 * 该组件用于频繁隐藏显示该组件的情况下，或者多tab的切换渲染
 * 决定让其继承container类
 * 保持其他属性，行为不变,
 * 注意，该组件已经没有renderTo配置，有该配置会报错
 */
Ext.define('Ext.ux.form.field.GridFieldExtendContainer', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.gridfieldextendcontainer',
    requires: ['Ext.form.field.VTypes'],
    _grid: null,
    selType: 'rowmodel',
    valueType: null,//规定了获取值的方式，id，idRef,默认
    _contentId: null,
    defaults: {},
    layout: 'fit',
    labelAlign: 'left',
    isFormField: true,
    valueSource: 'storeData',//’storeData‘,'storeProxy',规定getSubmitValue时，时从store.items还是从store.proxy.data中获取数据
    initComponent: function () {
        var me = this;
        if (!me.gridConfig) {
            throw new Error('gridConfig can not be null!');
        }
        me.callParent(arguments);
        me.on("disable", function (display) {
            if (display.getGrid()) {
                display.getGrid().setDisabled(true);
            }
        });
        me.on("enable", function (display) {
            if (display.getGrid()) {
                display.getGrid().setDisabled(false);
            }
        });
    },
    getSubmitValue: function () {
        var me = this;
        var value = [];
        var store = me._grid.getStore();
        var tranlateValue = function (valueType, data) {
            var value = null;
            if (valueType == "id") {
                value = data.id || data._id;
            } else if (valueType == "idRef") {
                value = {
                    _id: data.id || data._id,
                    clazz: data.clazz
                };
            } else {
                value = data;
            }
            return value;
        };
        if (me.valueSource == 'storeProxy') {
            if (Ext.isArray(store.proxy?.data)) {
                store.proxy.data.forEach(function (data) {
                    value.push(tranlateValue(me.valueType, data));
                })
            }
        } else {
            me._grid.getStore().each(function (record) {
                value.push(tranlateValue(me.valueType, record.data));
            });
        }
        return value;
    },
    //这个方法是form.form.getValues()调用的。用于表单提交（$(options.form).ajaxSubmit（））。
    getSubmitData: function () {
        var me = this, value = {};
        value[me.name] = me.getSubmitValue();
        return value;
    },
    diySetValue: function (value) {
        var me = this;
        me.setSubmitValue(value);
    },
    diyGetValue: function () {
        var me = this;
        return me.getSubmitValue();
    },
    setSubmitValue: function (value) {
        var me = this;
        var store;
        if (me.rendered) {
            store = me._grid.getStore();
        } else {
            store = me.gridConfig.store;
        }
        if (Ext.isArray(value)) {
            if (store.proxy && (store.proxy.type == 'memory' || store.proxy.type == 'pagingmemory')) {//处理本地分页store
                store.proxy.data = value;
                store.load();
            } else {
                store.loadData(value);
            }

        } else {
            store.loadData([]);//value没有值
            me.clearInvalid();//主动设置为空值时，不校验，对应reset操作
        }
    },
    getGrid: function () {
        return this._grid;
    },
    clearInvalid: function () {
        var me = this;

    },
    getStore: function () {
        return this._grid.getStore();
    },
    onRender: function () {
        this.callParent(arguments);

        this.initGrid();
    },

    initGrid: function () {
        var me = this;
        me._grid = me.add(Ext.merge(me.gridConfig, {
                xtype: 'grid',
                gridField: me,
                autoScroll: true
            })
        );
        me.clearError();
    },

    reset: function () {
        if (this._grid) {
            this._grid.getStore().removeAll();
        }
    },
    //当grid添加数据之后清除不能为空的错误提示。
    clearError: function () {
        var me = this;
        //var data = me._grid.getStore().data.items;
        me._grid.getStore().on('datachanged', function (compGrid) {
            var data = compGrid.data.items;
            if (!Ext.isEmpty(data)) {
                me.unsetActiveError();
                if (me.errorEl) {
                    //隐藏错误提示信息的dom
                    me.errorEl.dom.setAttribute('style', 'display: none');
                }
            } else {
                if ((!Ext.isEmpty(me.allowBlank) && !me.allowBlank) && Ext.isEmpty(data)) {
                    me.setActiveError('该输入项为必输项');
                    /*
                                        return false;不会再触发dataChanged的其他监听
                    */
                }
            }
        })
    },
    renderActiveError: function () {
        var me = this,
            activeError = me.getActiveError(),
            hasError = !!activeError;

        if (activeError !== me.lastActiveError) {
            me.fireEvent('errorchange', me, activeError);
            me.lastActiveError = activeError;
        }

        if (me.rendered && !me.isDestroyed && !me.preventMark) {
            // Add/remove invalid class
            //me.el[hasError ? 'addCls' : 'removeCls'](me.invalidCls);
            if (me._grid) {
                if (hasError) {
                    if (me._grid.body) {
                        me._grid.body.setStyle('borderColor', '#cf4c35')
                    }
                } else {
                    if (me._grid.body) {
                        me._grid.body.setStyle('borderColor', 'silver #d9d9d9 #d9d9d9')
                    }
                }
            }

            // Update the aria-invalid attribute
            me.getActionEl().dom.setAttribute('aria-invalid', hasError);

            // Update the errorEl (There will only be one if msgTarget is 'side' or 'under') with the error message text
            if (me.errorEl) {
                me.errorEl.dom.innerHTML = activeError;
                //改变样式显示错误信息
                me.errorEl.dom.setAttribute('style', '');
            }
            if (me._grid) {
                me.doComponentLayout();
                me._grid.doLayout();
            }
        }
    },
    //重写displayfield的验证方法，根据grid有无值来校验
    validate: function () {
        var me = this;
        if (me.disabled || Ext.isEmpty(me._grid)) {
            return true;
        }
        var data = me._grid.getStore().data.items;
        if ((!Ext.isEmpty(me.allowBlank) && !me.allowBlank) && Ext.isEmpty(data)) {
            me.setActiveError('该输入项为必输项');
            me.renderActiveError();
            return false;
        } else {
            return true;
        }
    },
    getErrors: function () {
        var me = this;
        var errors = [];
        if (!this.allowBlank && me.validate() == false) {
            errors.push('该输入项为必输项');
        }
        return errors;
    },
    isValid: function () {
        var me = this;
        return me.validate();
    }

})
