/**
 * Created by nan on 2018/8/22.
 * 该grid用于选择记录，通过setSubmitValue（）设置哪些记录是选择的,
 * 可以设置初始值，可以分页。
 * disbale功能通过使用submitValue进行管理
 */
Ext.define('Ext.ux.form.GridFieldV2', {
    extend: 'Ext.form.field.Display',
    alias: 'widget.gridfieldv2',
    mixins: {
        bindable: 'Ext.util.Bindable'
    },
    _grid: null,
    selType: 'rowmodel',
    _contentId: null,
    idProperty: null,
    submitValue: true,//!!!修改阻止提交,false默认不提交,这是form获取数据时调用的一个属性
    initComponent: function () {
        var me = this;
        me.selectedRecord = new Ext.util.MixedCollection();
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
            if (!display.getGrid()) {
                display.on('afterrender', function (view) {
                    view.getGrid().setDisabled(true);
                }, this, {
                    single: true
                })
            } else {
                display.getGrid().setDisabled(true);
            }
        });
        me.on("enable", function (display) {
            if (!display.getGrid()) {
                display.on('afterrender', function (view) {
                    view.getGrid().setDisabled(false);
                }, this, {
                    single: true
                })
            } else {
                display.getGrid().setDisabled(false);
            }
        });
        me.bindStore(me.store, true);//该组件接受store的事件
    },
    getSubmitValue: function () {
        var me = this;
        var value = [];
        value = me.selectedRecord.keys;
        return value;
    },

    //这个方法是form.form.getValues()调用的。用于表单提交（$(options.form).ajaxSubmit（））。
    getSubmitData: function () {
        var me = this,
            data = null,
            val;
        if (!me.disabled && me.submitValue && !me.isFileUpload()) {
            val = me.getSubmitValue();
            if (val !== null) {
                data = {};
                data[me.getName()] = val;
            }
        }
        return data;
    },
    //禁用时的处理
    setDisabled: function (boolean) {
        var me = this;
        if (boolean) {
            me.disable();
            me.submitValue = false;
        } else {
            me.enable();
            me.submitValue = true;
        }
    },
    setSubmitValue: function (value) {
        var me = this;
        if (me._grid.getStore().isLoading()) {
            me._grid.getStore().on('load', function () {
                var id = me.idProperty;
                var selectModel = me._grid.getSelectionModel();
                for (var i = 0; i < value.length; i++) {
                    me.selectedRecord.add(value[i], value[i]);
                }
                for (var i = 0; i < me.selectedRecord.length; i++) {
                    var index = me._grid.store.find(id, me.selectedRecord.keys[i]);
                    if (index > -1) {
                        selectModel.select(index, true, true);//选中，且不触发事件
                    }
                }
            }, this, {
                single: true
            })
        } else {
            var id = me.idProperty;
            var selectModel = me._grid.getSelectionModel();
            for (var i = 0; i < value.length; i++) {
                me.selectedRecord.add(value[i], value[i]);
            }
            for (var i = 0; i < me.selectedRecord.length; i++) {
                var index = me._grid.store.find(id, me.selectedRecord.keys[i]);
                if (index > -1) {
                    selectModel.select(index, true, true);//选中，且不触发事件
                }
            }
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
        //初始化配置的是否启用
        if (this.disabled) {
            this.fireEvent('disable', this);
        } else {
            this.fireEvent('enable', this);
        }
    },

    initGrid: function () {
        var me = this;
        me.gridConfig = Ext.merge(me.gridConfig, {
            renderTo: document.getElementById(me._contentId),
            //height:400,
            autoScroll: true
        });
        me._grid = new Ext.grid.Panel(me.gridConfig);
        me.idProperty = me._grid.getStore().proxy.getReader().getIdProperty();//获取标识记录的字段
        me._grid.on('select', function (checkModel, record) {
            me.selectedRecord.add(record.getId(), record.data);
        })
        me._grid.on('deselect', function (checkModel, record, index, eOpts) {
            me.selectedRecord.removeAtKey(record.getId());
        })
        me._grid.getStore().on('load', function (store, records, options) {
            //遍历collection恢复翻页选中的产品
            Ext.Array.each(me.selectedRecord, function () {
                for (var i = 0; i < records.length; i++) {
                    var record = records[i];
                    if (me.selectedRecord.get(record.getId())) {
                        me._grid.getSelectionModel().select(i, true, false);    //选中record，并且保持现有的选择，触发选中事件
                    } else {
                        me._grid.getSelectionModel().deselect(i, true);
                    }
                }
            });
        });
        //转发大小变化事件，修改子组件大小
        me._grid.relayEvents(me, ['resize'], 'field_');
        me._grid.on('field_resize', function () {
            this.doLayout();
        });
        me.clearError();
    },
    reset: function () {
        this._grid.getStore().removeAll();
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
                    return false;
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
            me.el[hasError ? 'addCls' : 'removeCls'](me.invalidCls);

            // Update the aria-invalid attribute
            me.getActionEl().dom.setAttribute('aria-invalid', hasError);

            // Update the errorEl (There will only be one if msgTarget is 'side' or 'under') with the error message text
            if (me.errorEl) {
                me.errorEl.dom.innerHTML = activeError;
                //改变样式显示错误信息
                me.errorEl.dom.setAttribute('style', '');
            }
        }
    },
//重写displayfield的验证方法，根据grid有无值来校验
    validate: function () {
        var me = this;
        if (!me._grid) {
            return true
        }
        var data = me._grid.getSelectionModel().selected.length;
        if ((!Ext.isEmpty(me.allowBlank) && !me.allowBlank) && data == 0 && me.submitValue) {
            me.setActiveError('该输入项为必输项');
            return false;
        } else {
            return true;
        }
    }
})

