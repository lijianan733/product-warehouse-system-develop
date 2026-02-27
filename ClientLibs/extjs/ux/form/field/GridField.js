/**
 *
 */
Ext.define('Ext.ux.form.GridField', {
    extend: 'Ext.form.field.Display',
    requires: ['Ext.form.field.VTypes'],
    alias: 'widget.gridfield',

    require: [
        'Ext.grid.Panel'
    ],

    _grid: null,

    selType: 'rowmodel',
    valueType: null,//规定了获取值的方式，id，idRef,默认
    valueSource: 'storeData',//’storeData‘,'storeProxy',规定使用getSubmitValue时，从store.items还是从store.proxy.data中获取数据
    _contentId: null,
    isEmptyHiddenGrid: false,
    initComponent: function () {
        var me = this;
        me.callParent(arguments);
        if (!me.gridConfig) {
            throw new Error('gridConfig can not be null!');
        }
        var gridConfig = me.gridConfig;
        me._contentId = me.gridConfig.renderTo || 'gridfield-content-id';
        var width = (gridConfig.width || 200);
        var height = (gridConfig.height || 200) + 50;
        var value = '<div id="' + me._contentId + '" ></div>';
        me.setValue(value);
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
        //处理渲染后，切换时渲染缺失
        me.on('show', function (gridField) {
            if (gridField._grid) {
                gridField._grid.getView().refresh();
            }
        })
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
    setSubmitValue: function (value) {
        var me = this;
        var store = me._grid.getStore();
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
    getStore: function () {
        return this._grid.getStore();
    },
    onRender: function () {
        this.callParent(arguments);

        this.initGrid();
    },

    initGrid: function () {
        var me = this;
        me.gridConfig = Ext.merge(me.gridConfig, {
            gridField: me,
            renderTo: document.getElementById(me._contentId),
            //height:400,
            autoScroll: true,
            showColumnHeaders: function (grid, className) {
                var headerCt = grid.headerCt;
                var columnHeaders = headerCt.query('headercontainer');
                Ext.each(columnHeaders, function (header) {
                    header.show();
                });
                className.forEach(item => {
                    grid.removeCls(item);
                })
            },
            hidenColumnHeaders: function (grid, className) {
                className.forEach(item => {
                    grid.cls = item;
                    grid.addCls(item);
                })
            },
            listeners: {
                afterrender: function (comp) {
                    const store = comp.store,
                        bottomBar = comp.getDockedItems('toolbar[dock="bottom"]');

                    if (me.isEmptyHiddenGrid) {
                        if (!store.getCount()) {
                            comp.hidenColumnHeaders(comp, [
                                'hide-header',
                                'hide-border',
                                'hide-toolbar-border',
                                'hide-grid-header-ct'
                            ]);
                            !Ext.isEmpty(bottomBar) && bottomBar[0].hide();
                        }

                        store.on('datachanged', function (store, eOpts) {
                            if (store.getCount()) {
                                comp.showColumnHeaders(comp, [
                                    'hide-header',
                                    'hide-border',
                                    'hide-toolbar-border',
                                    'hide-grid-header-ct',
                                ]);
                                !Ext.isEmpty(bottomBar) && bottomBar[0].show();
                            } else {
                                comp.hidenColumnHeaders(comp, [
                                    'hide-header',
                                    'hide-border',
                                    'hide-toolbar-border',
                                    'hide-grid-header-ct',
                                ]);
                                !Ext.isEmpty(bottomBar) && bottomBar[0].hide();
                            }
                        })
                    }
                },
            }
        });
        me._grid = new Ext.grid.Panel(me.gridConfig);
        me.clearError();
        //转发大小变化事件，修改子组件大小
        me._grid.relayEvents(me, ['resize'], 'field_');
        me._grid.on('field_resize', function () {
            this.doLayout();
        });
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
                    me._grid.body.setStyle('borderColor', '#cf4c35')
                } else {
                    me._grid.body.setStyle('borderColor', 'silver #d9d9d9 #d9d9d9')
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
        if (me.disabled) {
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

});
